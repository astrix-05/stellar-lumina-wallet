import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useFreighterWallet } from '../hooks'
import { WalletIcon, DisconnectIcon } from './Icons'

/**
 * Format a Stellar public key to shortened format (e.g., GABC...WXYZ)
 */
function formatAddress(address: string, prefixLength = 4, suffixLength = 4): string {
    if (!address || address.length < prefixLength + suffixLength) return address
    return `${address.slice(0, prefixLength)}...${address.slice(-suffixLength)}`
}

/**
 * WalletConnect component for connecting/disconnecting Freighter wallet
 * 
 * Features:
 * - Shows "Connect Wallet" button when disconnected
 * - Shows shortened wallet address and "Disconnect" button when connected
 * - Loading state during connection
 * - Error notifications via react-hot-toast
 * - Modern design with hover effects and smooth transitions
 */
export function WalletConnect() {
    const {
        isConnected,
        publicKey,
        isLoading,
        error,
        connect,
        disconnect,
        clearError,
    } = useFreighterWallet()

    // Show error toast when error state changes
    useEffect(() => {
        if (error) {
            toast.error(error)
            clearError()
        }
    }, [error, clearError])

    // Handle connect with success toast
    const handleConnect = async () => {
        const success = await connect()
        if (success) {
            toast.success('Wallet connected successfully!')
        }
    }

    // Handle disconnect with toast
    const handleDisconnect = () => {
        disconnect()
        toast.success('Wallet disconnected')
    }

    // Connected state - show address and disconnect button
    if (isConnected && publicKey) {
        return (
            <div className="flex items-center gap-3">
                {/* Wallet Address Display */}
                <div className="
          flex items-center gap-2 px-4 py-2.5
          bg-slate-800/60 backdrop-blur-md
          border border-slate-700/50
          rounded-xl
          transition-all duration-300
          hover:border-cosmic-500/30
        ">
                    {/* Connection indicator */}
                    <div className="relative">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    </div>

                    {/* Address */}
                    <span className="font-mono text-sm text-slate-200">
                        {formatAddress(publicKey, 4, 4)}
                    </span>

                    {/* Copy button */}
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(publicKey)
                            toast.success('Address copied to clipboard!')
                        }}
                        className="
              p-1 rounded-md
              text-slate-400 hover:text-white
              hover:bg-slate-700/50
              transition-all duration-200
            "
                        title="Copy address"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                    </button>
                </div>

                {/* Disconnect Button */}
                <button
                    onClick={handleDisconnect}
                    className="
            flex items-center gap-2 px-4 py-2.5
            bg-slate-800/40 backdrop-blur-md
            border border-slate-700/50
            rounded-xl
            text-slate-300 text-sm font-medium
            transition-all duration-300
            hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400
            active:scale-95
          "
                >
                    <DisconnectIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Disconnect</span>
                </button>
            </div>
        )
    }

    // Disconnected state - show connect button
    return (
        <button
            onClick={handleConnect}
            disabled={isLoading}
            className={`
        relative flex items-center justify-center gap-2
        px-6 py-3
        bg-gradient-to-r from-cosmic-500 to-stellar-500
        rounded-xl
        text-white font-semibold
        shadow-lg shadow-cosmic-500/25
        transition-all duration-300
        overflow-hidden
        ${isLoading
                    ? 'opacity-80 cursor-wait'
                    : 'hover:from-cosmic-400 hover:to-stellar-400 hover:shadow-xl hover:shadow-cosmic-500/40 hover:scale-105 active:scale-95'
                }
      `}
        >
            {/* Shine effect on hover */}
            <span className="
        absolute inset-0
        bg-gradient-to-r from-transparent via-white/20 to-transparent
        translate-x-[-100%]
        transition-transform duration-500
        group-hover:translate-x-[100%]
      " />

            {isLoading ? (
                <>
                    {/* Loading spinner */}
                    <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span>Connecting...</span>
                </>
            ) : (
                <>
                    <WalletIcon className="w-5 h-5" />
                    <span>Connect Wallet</span>
                </>
            )}
        </button>
    )
}
