import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import { sendXLMTransaction, getTransactionLink } from '../utils'

interface SendTransactionProps {
    publicKey: string | null
    balance: string | null
    onSuccess?: () => void
}

const MIN_AMOUNT = '0.0000001'

function isValidStellarAddress(address: string): boolean {
    return /^G[A-Z0-9]{55}$/.test(address)
}

/**
 * Enhanced send transaction form with better UX
 */
export function SendTransaction({ publicKey, balance, onSuccess }: SendTransactionProps) {
    const [destination, setDestination] = useState('')
    const [amount, setAmount] = useState('')
    const [memo, setMemo] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [lastTxHash, setLastTxHash] = useState<string | null>(null)
    const [errors, setErrors] = useState<{ destination?: string; amount?: string }>({})

    const validateForm = useCallback((): boolean => {
        const newErrors: { destination?: string; amount?: string } = {}

        if (!destination.trim()) {
            newErrors.destination = 'enter a destination address'
        } else if (!isValidStellarAddress(destination.trim())) {
            newErrors.destination = 'invalid stellar address (starts with G)'
        } else if (destination.trim() === publicKey) {
            newErrors.destination = "can't send to yourself"
        }

        const amountNum = parseFloat(amount)
        if (!amount.trim()) {
            newErrors.amount = 'enter an amount'
        } else if (isNaN(amountNum) || amountNum <= 0) {
            newErrors.amount = 'enter a valid amount'
        } else if (amountNum < parseFloat(MIN_AMOUNT)) {
            newErrors.amount = 'amount too small'
        } else if (balance && amountNum > parseFloat(balance)) {
            newErrors.amount = 'not enough balance'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }, [destination, amount, publicKey, balance])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!publicKey) {
            toast.error('connect wallet first')
            return
        }

        if (!validateForm()) return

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
                toast.success(`sent ${amount} xlm!`, { icon: '✦' })
                setDestination('')
                setAmount('')
                setMemo('')
                setErrors({})
                onSuccess?.()
            } else {
                toast.error(result.error || 'transaction failed')
            }
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'transaction failed')
        } finally {
            setIsLoading(false)
        }
    }

    const setMaxAmount = () => {
        if (balance) {
            // Leave small amount for fees
            const maxAmount = Math.max(0, parseFloat(balance) - 0.00001)
            setAmount(maxAmount.toFixed(7))
            setErrors(prev => ({ ...prev, amount: undefined }))
        }
    }

    if (!publicKey) {
        return (
            <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50">
                <p className="text-neutral-500 text-sm">connect wallet to send xlm</p>
            </div>
        )
    }

    return (
        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50">
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* destination */}
                <div>
                    <label className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                        <span>to address</span>
                        <span className="text-neutral-600">stellar public key</span>
                    </label>
                    <input
                        type="text"
                        value={destination}
                        onChange={(e) => {
                            setDestination(e.target.value.toUpperCase())
                            setErrors(prev => ({ ...prev, destination: undefined }))
                        }}
                        placeholder="GXXX...XXXX"
                        disabled={isLoading}
                        className={`w-full bg-neutral-900 border rounded-lg px-4 py-3 text-sm font-mono placeholder-neutral-700 focus:outline-none transition-all ${errors.destination
                                ? 'border-red-500/50 focus:border-red-500/50'
                                : 'border-neutral-800 focus:border-neutral-600 hover:border-neutral-700'
                            }`}
                    />
                    {errors.destination && (
                        <p className="flex items-center gap-1 text-xs text-red-400 mt-1.5">
                            <span>⚠</span> {errors.destination}
                        </p>
                    )}
                </div>

                {/* amount */}
                <div>
                    <label className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                        <span>amount</span>
                        {balance && (
                            <button
                                type="button"
                                onClick={setMaxAmount}
                                className="text-neutral-500 hover:text-white transition-colors"
                            >
                                max: {parseFloat(balance).toFixed(2)} xlm
                            </button>
                        )}
                    </label>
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
                            step="any"
                            disabled={isLoading}
                            className={`w-full bg-neutral-900 border rounded-lg px-4 py-3 pr-14 text-sm placeholder-neutral-700 focus:outline-none transition-all ${errors.amount
                                    ? 'border-red-500/50 focus:border-red-500/50'
                                    : 'border-neutral-800 focus:border-neutral-600 hover:border-neutral-700'
                                }`}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-600">xlm</span>
                    </div>
                    {errors.amount && (
                        <p className="flex items-center gap-1 text-xs text-red-400 mt-1.5">
                            <span>⚠</span> {errors.amount}
                        </p>
                    )}
                </div>

                {/* memo */}
                <div>
                    <label className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                        <span>memo <span className="text-neutral-600">(optional)</span></span>
                        <span className="text-neutral-600">{memo.length}/28</span>
                    </label>
                    <input
                        type="text"
                        value={memo}
                        onChange={(e) => setMemo(e.target.value)}
                        placeholder="add a note to your transaction"
                        maxLength={28}
                        disabled={isLoading}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm placeholder-neutral-700 focus:outline-none focus:border-neutral-600 hover:border-neutral-700 transition-all"
                    />
                </div>

                {/* submit */}
                <button
                    type="submit"
                    disabled={isLoading || !destination || !amount}
                    className="w-full py-3 bg-white text-black text-sm font-medium rounded-lg hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <span className="animate-spin">○</span>
                            signing in freighter...
                        </>
                    ) : (
                        <>
                            send xlm
                            <span className="text-black/50">→</span>
                        </>
                    )}
                </button>

                {/* helper text */}
                <p className="text-center text-[10px] text-neutral-600">
                    fee: ~0.00001 xlm • you'll confirm in freighter
                </p>

                {/* success state */}
                {lastTxHash && (
                    <div className="mt-4 p-4 border border-green-500/20 rounded-lg bg-green-500/5 animate-fadeIn">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-green-400">✓</span>
                            <span className="text-sm text-green-300">transaction successful!</span>
                        </div>
                        <a
                            href={getTransactionLink(lastTxHash)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-neutral-400 hover:text-white transition-colors inline-flex items-center gap-1"
                        >
                            view on stellar expert
                            <span>↗</span>
                        </a>
                    </div>
                )}
            </form>
        </div>
    )
}
