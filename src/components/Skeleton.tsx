// Skeleton components for loading states

interface SkeletonProps {
    width?: string
    height?: string
    className?: string
}

export function Skeleton({ width = '100%', height = '1rem', className = '' }: SkeletonProps) {
    return (
        <div
            className={`skeleton ${className}`}
            style={{ width, height }}
        />
    )
}

export function BalanceCardSkeleton() {
    return (
        <div className="p-6 border border-neutral-800 rounded-lg">
            <Skeleton height="2rem" width="8rem" className="mb-2" />
            <Skeleton height="1rem" width="4rem" />
        </div>
    )
}

export function SendTransactionSkeleton() {
    return (
        <div className="p-6 border border-neutral-800 rounded-lg space-y-4">
            <div>
                <Skeleton height="0.75rem" width="2rem" className="mb-1.5" />
                <Skeleton height="2.5rem" />
            </div>
            <div>
                <Skeleton height="0.75rem" width="3rem" className="mb-1.5" />
                <Skeleton height="2.5rem" />
            </div>
            <Skeleton height="2.5rem" />
        </div>
    )
}
