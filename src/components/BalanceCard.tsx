import { useBalanceFetcher } from '../hooks'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface BalanceCardProps {
    publicKey: string | null
}

/**
 * Enhanced balance display card with better interactions
 */
export function BalanceCard({ publicKey }: BalanceCardProps) {
    const { balance, isLoading, error, refetchBalance } = useBalanceFetcher(publicKey)
    const [isRefreshing, setIsRefreshing] = useState(false)

    // Check if account is unfunded based on error message
    const isUnfunded = error?.includes('not funded') || error?.includes('not found')

    const handleRefresh = async () => {
        setIsRefreshing(true)
        await refetchBalance()
        setIsRefreshing(false)
        toast.success('balance updated', { icon: '↻' })
    }

    const copyBalance = () => {
        if (balance) {
            navigator.clipboard.writeText(balance)
            toast.success('balance copied', { icon: '📋' })
        }
    }

    if (!publicKey) {
        return (
            <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50">
                <p className="text-neutral-500 text-sm">connect wallet to view balance</p>
            </div>
        )
    }

    if (isLoading && !balance) {
        return (
            <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50">
                <div className="flex items-center gap-2 text-neutral-500 text-sm">
                    <span className="animate-spin">○</span>
                    loading balance...
                </div>
            </div>
        )
    }

    if (isUnfunded) {
        return (
            <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50">
                <div className="flex items-start gap-3">
                    <span className="text-xl">💧</span>
                    <div>
                        <p className="text-neutral-300 text-sm mb-2">account not funded yet</p>
                        <p className="text-xs text-neutral-500 mb-3">
                            new stellar accounts need at least 1 xlm to activate
                        </p>
                        <a
                            href={`https://friendbot.stellar.org?addr=${publicKey}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-white hover:text-neutral-300 transition-colors"
                        >
                            get free testnet xlm →
                        </a>
                    </div>
                </div>
            </div>
        )
    }

    if (error && !balance) {
        return (
            <div className="p-6 border border-red-500/20 rounded-xl bg-red-500/5">
                <div className="flex items-start gap-3">
                    <span className="text-sm">⚠️</span>
                    <div>
                        <p className="text-red-300 text-sm mb-2">couldn't fetch balance</p>
                        <p className="text-xs text-neutral-500 mb-3">{error}</p>
                        <button
                            onClick={handleRefresh}
                            className="text-xs text-neutral-400 hover:text-white transition-colors"
                        >
                            try again →
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const formattedBalance = balance ? parseFloat(balance).toFixed(4) : '0.0000'
    const [whole, decimal] = formattedBalance.split('.')

    return (
        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/50 hover:border-neutral-700 transition-colors group">
            <div
                className="flex items-baseline gap-1 mb-2 cursor-pointer"
                onClick={copyBalance}
                title="click to copy"
            >
                <span className="text-4xl font-light tracking-tight">{whole}</span>
                <span className="text-2xl text-neutral-500">.{decimal}</span>
                <span className="text-neutral-500 text-sm ml-1">xlm</span>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="tag tag-success">testnet</span>
                    <span className="text-[10px] text-neutral-600">auto-refreshes every 10s</span>
                </div>
                <button
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className={`text-sm text-neutral-500 hover:text-white transition-colors p-1 rounded hover:bg-neutral-800 ${isRefreshing ? 'animate-spin' : ''}`}
                    title="refresh balance"
                >
                    ↻
                </button>
            </div>
        </div>
    )
}
