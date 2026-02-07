import { useFreighterWallet } from '../hooks'
import toast from 'react-hot-toast'

/**
 * Enhanced wallet connect button with better feedback
 */
export function WalletConnect() {
    const { isConnected, publicKey, isLoading, isFreighterInstalled, connect, disconnect } = useFreighterWallet()

    const formatAddress = (address: string) => {
        return `${address.slice(0, 4)}...${address.slice(-4)}`
    }

    const handleConnect = async () => {
        if (!isFreighterInstalled) {
            toast.error('freighter not found', {
                icon: '🔌',
            })
            window.open('https://freighter.app', '_blank')
            return
        }

        const success = await connect()
        if (success) {
            toast.success('wallet connected!', {
                icon: '✦',
            })
        }
    }

    const handleDisconnect = () => {
        disconnect()
        toast.success('wallet disconnected', {
            icon: '👋',
        })
    }

    // loading state
    if (isLoading) {
        return (
            <button
                disabled
                className="flex items-center gap-2 text-xs px-4 py-2 border border-neutral-800 rounded-lg text-neutral-500"
            >
                <span className="animate-spin text-sm">○</span>
                connecting...
            </button>
        )
    }

    // connected state
    if (isConnected && publicKey) {
        return (
            <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-xs text-neutral-400 font-mono">{formatAddress(publicKey)}</span>
                </div>
                <button
                    onClick={handleDisconnect}
                    className="text-xs px-3 py-2 border border-neutral-700 rounded-lg hover:border-red-500/50 hover:text-red-400 transition-all"
                    title="disconnect wallet"
                >
                    disconnect
                </button>
            </div>
        )
    }

    // disconnected state
    return (
        <button
            onClick={handleConnect}
            className="text-xs px-4 py-2.5 bg-white text-black rounded-lg hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all font-medium"
        >
            connect wallet
        </button>
    )
}
