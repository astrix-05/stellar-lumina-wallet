import { ReactNode, useState } from 'react'

interface TooltipProps {
    /** Content to show in the tooltip */
    content: string
    /** Element that triggers the tooltip */
    children: ReactNode
    /** Position of the tooltip */
    position?: 'top' | 'bottom' | 'left' | 'right'
    /** Delay before showing tooltip (ms) */
    delay?: number
}

/**
 * Tooltip component for showing helpful information
 * 
 * @example
 * ```tsx
 * <Tooltip content="Your Stellar address starts with G">
 *   <span className="cursor-help">Public Key</span>
 * </Tooltip>
 * ```
 */
export function Tooltip({
    content,
    children,
    position = 'top',
    delay = 200
}: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false)
    const [timeoutId, setTimeoutId] = useState<ReturnType<typeof setTimeout> | null>(null)

    const showTooltip = () => {
        const id = setTimeout(() => setIsVisible(true), delay)
        setTimeoutId(id)
    }

    const hideTooltip = () => {
        if (timeoutId) {
            clearTimeout(timeoutId)
            setTimeoutId(null)
        }
        setIsVisible(false)
    }

    const positionClasses = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    }

    const arrowClasses = {
        top: 'top-full left-1/2 -translate-x-1/2 border-t-slate-800 border-x-transparent border-b-transparent',
        bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-slate-800 border-x-transparent border-t-transparent',
        left: 'left-full top-1/2 -translate-y-1/2 border-l-slate-800 border-y-transparent border-r-transparent',
        right: 'right-full top-1/2 -translate-y-1/2 border-r-slate-800 border-y-transparent border-l-transparent',
    }

    return (
        <div
            className="relative inline-block"
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
            onFocus={showTooltip}
            onBlur={hideTooltip}
        >
            {children}

            {isVisible && (
                <div
                    className={`
            absolute z-50 ${positionClasses[position]}
            px-3 py-2 rounded-lg
            bg-slate-800 border border-slate-700
            text-xs text-slate-200
            whitespace-nowrap
            shadow-lg shadow-black/20
            animate-fadeIn
          `}
                    role="tooltip"
                >
                    {content}
                    <div
                        className={`
              absolute w-0 h-0
              border-4 ${arrowClasses[position]}
            `}
                    />
                </div>
            )}
        </div>
    )
}

/**
 * Info icon with tooltip
 */
export function InfoTooltip({ content }: { content: string }) {
    return (
        <Tooltip content={content}>
            <span className="
        inline-flex items-center justify-center
        w-4 h-4 rounded-full
        bg-slate-700/50 text-slate-400
        text-xs cursor-help
        hover:bg-slate-600/50 hover:text-slate-300
        transition-colors
      ">
                ?
            </span>
        </Tooltip>
    )
}
