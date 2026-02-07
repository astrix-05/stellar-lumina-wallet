import { Component, ReactNode, ErrorInfo } from 'react'

interface ErrorBoundaryProps {
    children: ReactNode
    fallback?: ReactNode
    onError?: (error: Error, errorInfo: ErrorInfo) => void
}

interface ErrorBoundaryState {
    hasError: boolean
    error: Error | null
}

/**
 * Minimal error boundary component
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
        console.error('error boundary:', error, errorInfo)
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
                <div className="min-h-screen bg-black flex items-center justify-center p-6">
                    <div className="text-center max-w-sm">
                        <p className="text-xl mb-2">×</p>
                        <h1 className="text-sm font-medium mb-2">something went wrong</h1>
                        <p className="text-xs text-neutral-500 mb-6">
                            {this.state.error?.message || 'an unexpected error occurred'}
                        </p>
                        <button
                            onClick={this.handleRetry}
                            className="text-xs px-4 py-2 bg-white text-black rounded hover:opacity-80 transition-opacity"
                        >
                            try again
                        </button>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
