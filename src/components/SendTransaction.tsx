import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { sendXLMTransaction, getTransactionLink, TOOLTIPS } from '../utils'
import { InfoTooltip } from './Tooltip'

interface SendTransactionProps {
    /** Source wallet public key */
    publicKey: string | null
    /** Current XLM balance (for validation) */
    balance: string | null
    /** Callback when transaction completes successfully */
    onSuccess?: () => void
}

/** Minimum XLM amount (smallest unit) */
const MIN_AMOUNT = '0.0000001'

/**
 * Validate Stellar public key format
 */
function isValidStellarAddress(address: string): boolean {
    return /^G[A-Z0-9]{55}$/.test(address)
}

/**
 * SendTransaction component for sending XLM to another address
 * 
 * Features:
 * - Input validation for address and amount
 * - Loading state during transaction
 * - Success/error feedback with toast notifications
 * - Transaction hash link to Stellar Expert
 * - Modern responsive UI
 */
export function SendTransaction({ publicKey, balance, onSuccess }: SendTransactionProps) {
    const [destination, setDestination] = useState('')
    const [amount, setAmount] = useState('')
    const [memo, setMemo] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [lastTxHash, setLastTxHash] = useState<string | null>(null)
    const [errors, setErrors] = useState<{ destination?: string; amount?: string }>({})

    /**
     * Validate form inputs
     */
    const validateForm = useCallback((): boolean => {
        const newErrors: { destination?: string; amount?: string } = {}

        // Validate destination
        if (!destination.trim()) {
            newErrors.destination = 'Destination address is required'
        } else if (!isValidStellarAddress(destination.trim())) {
            newErrors.destination = 'Invalid Stellar address format (must start with G)'
        } else if (destination.trim() === publicKey) {
            newErrors.destination = 'Cannot send to your own address'
        }

        // Validate amount
        const amountNum = parseFloat(amount)
        if (!amount.trim()) {
            newErrors.amount = 'Amount is required'
        } else if (isNaN(amountNum) || amountNum <= 0) {
            newErrors.amount = 'Amount must be a positive number'
        } else if (amountNum < parseFloat(MIN_AMOUNT)) {
            newErrors.amount = `Minimum amount is ${MIN_AMOUNT} XLM`
        } else if (balance && amountNum > parseFloat(balance)) {
            newErrors.amount = 'Amount exceeds available balance'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }, [destination, amount, publicKey, balance])

    /**
     * Handle form submission
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!publicKey) {
            toast.error('Please connect your wallet first')
            return
        }

        if (!validateForm()) {
            return
        }

        setIsLoading(true)
        setLastTxHash(null)

        try {
            const result = await sendXLMTransaction({
                sourcePublicKey: publicKey,
                destinationAddress: destination.trim(),
                amount: amount.trim(),
                memo: memo.trim() || undefined,
            })

            if (result.success) {
                setLastTxHash(result.hash)
                toast.success(
                    <div>
                        <p className="font-semibold">Transaction successful! 🎉</p>
                        <p className="text-sm opacity-80">Ledger: {result.ledger}</p>
                    </div>
                )
                // Clear form
                setDestination('')
                setAmount('')
                setMemo('')
                // Trigger balance refresh
                onSuccess?.()
            } else {
                toast.error(result.error)
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Transaction failed'
            toast.error(errorMessage)
        } finally {
            setIsLoading(false)
        }
    }

    // Not connected state
    if (!publicKey) {
        return (
            <div className="
        w-full max-w-md mx-auto p-6 rounded-2xl
        bg-slate-800/40 border border-slate-700/50
        backdrop-blur-xl text-center
      ">
                <p className="text-slate-400">Connect your wallet to send XLM</p>
            </div>
        )
    }

    return (
        <div className="
      w-full max-w-md mx-auto
      rounded-2xl overflow-hidden
      bg-gradient-to-br from-slate-800/60 to-slate-900/60
      border border-slate-700/50
      backdrop-blur-xl
      shadow-xl
    ">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-700/50">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-cosmic-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 19l-7-7 7-7M19 12H5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(180 12 12)" />
                    </svg>
                    Send XLM
                </h3>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Destination Field */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-300 flex items-center gap-1.5">
                        Destination Address
                        <InfoTooltip content={TOOLTIPS.publicKey} />
                    </label>
                    <input
                        type="text"
                        value={destination}
                        onChange={(e) => {
                            setDestination(e.target.value)
                            setErrors(prev => ({ ...prev, destination: undefined }))
                        }}
                        placeholder="G..."
                        disabled={isLoading}
                        className={`
              w-full px-4 py-3 rounded-xl
              bg-slate-800/50 border
              text-white placeholder-slate-500
              font-mono text-sm
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-cosmic-500/50
              disabled:opacity-50 disabled:cursor-not-allowed
              ${errors.destination
                                ? 'border-red-500/50 focus:border-red-500'
                                : 'border-slate-700/50 focus:border-cosmic-500/50'
                            }
            `}
                    />
                    {errors.destination && (
                        <p className="text-sm text-red-400 flex items-center gap-1">
                            <span>⚠️</span> {errors.destination}
                        </p>
                    )}
                </div>

                {/* Amount Field */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="block text-sm font-medium text-slate-300">
                            Amount (XLM)
                        </label>
                        {balance && (
                            <button
                                type="button"
                                onClick={() => setAmount(balance)}
                                className="text-xs text-cosmic-400 hover:text-cosmic-300 transition-colors"
                            >
                                Max: {parseFloat(balance).toFixed(2)}
                            </button>
                        )}
                    </div>
                    <div className="relative">
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => {
                                setAmount(e.target.value)
                                setErrors(prev => ({ ...prev, amount: undefined }))
                            }}
                            placeholder="0.00"
                            min={MIN_AMOUNT}
                            step="0.0000001"
                            disabled={isLoading}
                            className={`
                w-full px-4 py-3 pr-16 rounded-xl
                bg-slate-800/50 border
                text-white placeholder-slate-500
                text-lg font-medium
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-cosmic-500/50
                disabled:opacity-50 disabled:cursor-not-allowed
                [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
                ${errors.amount
                                    ? 'border-red-500/50 focus:border-red-500'
                                    : 'border-slate-700/50 focus:border-cosmic-500/50'
                                }
              `}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                            XLM
                        </span>
                    </div>
                    {errors.amount && (
                        <p className="text-sm text-red-400 flex items-center gap-1">
                            <span>⚠️</span> {errors.amount}
                        </p>
                    )}
                </div>

                {/* Memo Field (Optional) */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-300 flex items-center gap-1.5">
                        Memo <span className="text-slate-500">(optional)</span>
                        <InfoTooltip content={TOOLTIPS.memo} />
                    </label>
                    <input
                        type="text"
                        value={memo}
                        onChange={(e) => setMemo(e.target.value)}
                        placeholder="Add a note..."
                        maxLength={28}
                        disabled={isLoading}
                        className="
              w-full px-4 py-3 rounded-xl
              bg-slate-800/50 border border-slate-700/50
              text-white placeholder-slate-500
              text-sm
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-cosmic-500/50 focus:border-cosmic-500/50
              disabled:opacity-50 disabled:cursor-not-allowed
            "
                    />
                    <p className="text-xs text-slate-500">{memo.length}/28 characters</p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading || !destination || !amount}
                    className={`
            w-full py-4 rounded-xl
            font-semibold text-white
            transition-all duration-300
            flex items-center justify-center gap-2
            ${isLoading
                            ? 'bg-slate-700 cursor-wait'
                            : 'bg-gradient-to-r from-cosmic-500 to-stellar-500 hover:from-cosmic-400 hover:to-stellar-400 hover:shadow-lg hover:shadow-cosmic-500/25 active:scale-[0.98]'
                        }
            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none
          `}
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Send XLM</span>
                            <kbd className="kbd ml-1 hidden sm:inline">↵</kbd>
                        </>
                    )}
                </button>

                {/* Last Transaction */}
                {lastTxHash && (
                    <div className="
            p-4 rounded-xl
            bg-emerald-500/10 border border-emerald-500/20
            text-center
          ">
                        <p className="text-sm text-emerald-300 mb-2">✓ Transaction Successful</p>
                        <a
                            href={getTransactionLink(lastTxHash)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                inline-flex items-center gap-1
                text-sm text-emerald-400 hover:text-emerald-300
                underline underline-offset-2
                transition-colors
              "
                        >
                            View on Stellar Expert
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>
                )}
            </form>
        </div>
    )
}
