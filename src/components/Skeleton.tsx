import { ReactNode } from 'react'

interface SkeletonProps {
    /** Width of skeleton (CSS value) */
    width?: string
    /** Height of skeleton (CSS value) */
    height?: string
    /** Whether skeleton is rounded (pill shape) */
    rounded?: boolean
    /** Additional CSS classes */
    className?: string
}

/**
 * Basic skeleton loading placeholder
 */
export function Skeleton({
    width = '100%',
    height = '1rem',
    rounded = false,
    className = ''
}: SkeletonProps) {
    return (
        <div
            className={`
        bg-slate-700/50 animate-pulse
        ${rounded ? 'rounded-full' : 'rounded-lg'}
        ${className}
      `}
            style={{ width, height }}
        />
    )
}

/**
 * Balance card skeleton for loading state
 */
export function BalanceCardSkeleton() {
    return (
        <div className="
      w-full max-w-md mx-auto p-6 sm:p-8 rounded-2xl
      bg-gradient-to-br from-slate-800/60 to-slate-900/60
      border border-slate-700/50
      backdrop-blur-xl
    ">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Skeleton width="2rem" height="2rem" rounded />
                    <Skeleton width="5rem" height="1rem" />
                </div>
                <Skeleton width="2.5rem" height="2.5rem" rounded />
            </div>

            {/* Balance */}
            <div className="space-y-2 mb-4">
                <Skeleton width="60%" height="3rem" />
                <Skeleton width="40%" height="1rem" />
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-slate-700/50 flex justify-between">
                <Skeleton width="8rem" height="0.75rem" />
                <Skeleton width="3rem" height="0.75rem" />
            </div>
        </div>
    )
}

/**
 * Send transaction form skeleton
 */
export function SendTransactionSkeleton() {
    return (
        <div className="
      w-full max-w-md mx-auto rounded-2xl overflow-hidden
      bg-gradient-to-br from-slate-800/60 to-slate-900/60
      border border-slate-700/50
      backdrop-blur-xl
    ">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                    <Skeleton width="1.25rem" height="1.25rem" rounded />
                    <Skeleton width="4rem" height="1.25rem" />
                </div>
            </div>

            {/* Form Fields */}
            <div className="p-6 space-y-5">
                {/* Destination */}
                <div className="space-y-2">
                    <Skeleton width="8rem" height="0.875rem" />
                    <Skeleton height="3rem" />
                </div>

                {/* Amount */}
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Skeleton width="5rem" height="0.875rem" />
                        <Skeleton width="4rem" height="0.875rem" />
                    </div>
                    <Skeleton height="3rem" />
                </div>

                {/* Memo */}
                <div className="space-y-2">
                    <Skeleton width="6rem" height="0.875rem" />
                    <Skeleton height="3rem" />
                </div>

                {/* Button */}
                <Skeleton height="3.5rem" className="rounded-xl" />
            </div>
        </div>
    )
}

/**
 * Wallet address skeleton
 */
export function AddressSkeleton() {
    return (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/60 rounded-xl">
            <Skeleton width="0.625rem" height="0.625rem" rounded />
            <Skeleton width="6rem" height="0.875rem" />
        </div>
    )
}

/**
 * Generic card skeleton wrapper
 */
export function CardSkeleton({ children }: { children: ReactNode }) {
    return (
        <div className="
      p-6 rounded-2xl
      bg-slate-800/40 border border-slate-700/50
      backdrop-blur-xl animate-pulse
    ">
            {children}
        </div>
    )
}

/**
 * Transaction list item skeleton
 */
export function TransactionItemSkeleton() {
    return (
        <div className="flex items-center justify-between p-4 border-b border-slate-700/30 last:border-0">
            <div className="flex items-center gap-3">
                <Skeleton width="2.5rem" height="2.5rem" rounded />
                <div className="space-y-1">
                    <Skeleton width="8rem" height="0.875rem" />
                    <Skeleton width="5rem" height="0.75rem" />
                </div>
            </div>
            <div className="text-right space-y-1">
                <Skeleton width="4rem" height="0.875rem" />
                <Skeleton width="3rem" height="0.75rem" />
            </div>
        </div>
    )
}
