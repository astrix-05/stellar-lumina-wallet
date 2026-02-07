import { useState, useEffect } from 'react'
import { useBalanceFetcher } from '../hooks'

interface BalanceCardProps {
    /** Stellar public key to fetch balance for */
    publicKey: string | null
}

/**
 * BalanceCard component that displays XLM balance with elegant design
 * 
 * Features:
 * - Gradient background with glassmorphism effect
 * - Loading state with skeleton animation
 * - Unfunded account message with testnet faucet link
 * - Refresh button with rotation animation
 * - Animated number transitions
 * - Responsive design for mobile and desktop
 */
export function BalanceCard({ publicKey }: BalanceCardProps) {
    const { balance, isLoading, error, refetchBalance } = useBalanceFetcher(publicKey)
    const [displayBalance, setDisplayBalance] = useState<string>('0')
    const [isRefreshing, setIsRefreshing] = useState(false)

    // Animate balance changes
    useEffect(() => {
        if (balance !== null) {
            setDisplayBalance(balance)
        }
    }, [balance])

    // Handle refresh with animation
    const handleRefresh = async () => {
        setIsRefreshing(true)
        await refetchBalance()
        setTimeout(() => setIsRefreshing(false), 500)
    }

    // Format balance for display with commas
    const formatBalance = (bal: string): string => {
        const num = parseFloat(bal)
        return num.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 7,
        })
    }

    // Not connected state
    if (!publicKey) {
        return (
            <div className="
        relative overflow-hidden
        w-full max-w-md mx-auto
        p-6 rounded-2xl
        bg-gradient-to-br from-slate-800/80 to-slate-900/80
        border border-slate-700/50
        backdrop-blur-xl
      ">
                <div className="text-center text-slate-400">
                    <p>Connect your wallet to view balance</p>
                </div>
            </div>
        )
    }

    return (
        <div className="
      relative overflow-hidden
      w-full max-w-md mx-auto
      rounded-2xl
      bg-gradient-to-br from-cosmic-900/40 via-slate-900/60 to-stellar-900/40
      border border-cosmic-500/20
      backdrop-blur-xl
      shadow-2xl shadow-cosmic-500/10
    ">
            {/* Animated gradient background */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 -left-4 w-24 h-24 bg-cosmic-500 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 -right-4 w-32 h-32 bg-stellar-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Card content */}
            <div className="relative p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cosmic-400 to-stellar-400 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">✦</span>
                        </div>
                        <span className="text-slate-300 font-medium">XLM Balance</span>
                    </div>

                    {/* Refresh button */}
                    <button
                        onClick={handleRefresh}
                        disabled={isLoading}
                        className={`
              p-2 rounded-lg
              text-slate-400 hover:text-white
              bg-slate-800/50 hover:bg-slate-700/50
              border border-slate-700/50 hover:border-cosmic-500/30
              transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
              ${isRefreshing ? 'animate-spin' : ''}
            `}
                        title="Refresh balance"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12a9 9 0 11-2.636-6.364" strokeLinecap="round" />
                            <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Balance display */}
                <div className="mb-4">
                    {isLoading && !balance ? (
                        // Loading skeleton
                        <div className="space-y-2">
                            <div className="h-12 bg-slate-700/50 rounded-lg animate-pulse w-3/4" />
                            <div className="h-4 bg-slate-700/30 rounded animate-pulse w-1/2" />
                        </div>
                    ) : error ? (
                        // Error state (unfunded account)
                        <div className="space-y-3">
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl sm:text-5xl font-bold text-white transition-all duration-500">
                                    0
                                </span>
                                <span className="text-xl text-slate-400 font-medium">XLM</span>
                            </div>
                            <div className="
                p-3 rounded-xl
                bg-amber-500/10 border border-amber-500/20
                text-amber-300 text-sm
              ">
                                <p className="mb-2">⚠️ This account is not funded yet.</p>
                                <a
                                    href="https://friendbot.stellar.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    inline-flex items-center gap-1
                    text-amber-200 hover:text-white
                    underline underline-offset-2
                    transition-colors
                  "
                                >
                                    Get free testnet XLM →
                                </a>
                            </div>
                        </div>
                    ) : (
                        // Balance display with animation
                        <div className="space-y-1">
                            <div className="flex items-baseline gap-2">
                                <span
                                    className="
                    text-4xl sm:text-5xl font-bold text-white
                    transition-all duration-500
                    tabular-nums
                  "
                                    key={displayBalance}
                                    style={{
                                        animation: 'fadeInUp 0.5s ease-out',
                                    }}
                                >
                                    {formatBalance(displayBalance)}
                                </span>
                                <span className="text-xl text-slate-400 font-medium">XLM</span>
                            </div>
                            <p className="text-sm text-slate-500">
                                Stellar Testnet
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer with last updated indicator */}
                {balance && (
                    <div className="
            pt-4 border-t border-slate-700/50
            flex items-center justify-between
            text-xs text-slate-500
          ">
                        <span>Auto-refreshes every 10s</span>
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Live</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Inline keyframes for animation */}
            <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    )
}
