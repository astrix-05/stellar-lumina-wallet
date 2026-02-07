import { Component, ErrorInfo, ReactNode } from 'react'

interface ErrorBoundaryProps {
    /** Child components to wrap */
    children: ReactNode
    /** Optional fallback UI to show when error occurs */
    fallback?: ReactNode
    /** Optional callback when error is caught */
    onError?: (error: Error, errorInfo: ErrorInfo) => void
}

interface ErrorBoundaryState {
    hasError: boolean
    error: Error | null
}

/**
 * Error Boundary component for catching React errors
 * 
 * Catches JavaScript errors in child component tree and displays
 * a fallback UI instead of crashing the whole app.
 * 
 * @example
 * ```tsx
 * <ErrorBoundary fallback={<div>Something went wrong</div>}>
 *   <MyComponent />
 * </ErrorBoundary>
 * ```
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props)
        this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error }
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error('ErrorBoundary caught an error:', error, errorInfo)
        this.props.onError?.(error, errorInfo)
    }

    handleRetry = (): void => {
        this.setState({ hasError: false, error: null })
    }

    render(): ReactNode {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback
            }

            return (
                <div className="
          min-h-[200px] flex flex-col items-center justify-center
          p-8 rounded-2xl
          bg-slate-800/50 border border-red-500/20
          text-center
        ">
                    <div className="
            w-16 h-16 mb-4 rounded-full
            bg-red-500/10 border border-red-500/20
            flex items-center justify-center
          ">
                        <svg className="w-8 h-8 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                        Something went wrong
                    </h3>
                    <p className="text-sm text-slate-400 mb-4 max-w-md">
                        {this.state.error?.message || 'An unexpected error occurred'}
                    </p>
                    <button
                        onClick={this.handleRetry}
                        className="
              px-4 py-2 rounded-lg
              bg-red-500/10 border border-red-500/30
              text-red-400 text-sm font-medium
              hover:bg-red-500/20 hover:border-red-500/40
              transition-all duration-200
            "
                    >
                        Try Again
                    </button>
                </div>
            )
        }

        return this.props.children
    }
}
