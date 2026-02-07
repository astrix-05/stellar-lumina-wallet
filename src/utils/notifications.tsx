import toast, { ToastOptions } from 'react-hot-toast'

/**
 * Custom toast styling for the cosmic theme
 */
const baseStyle: React.CSSProperties = {
    background: 'rgba(15, 23, 42, 0.95)',
    color: '#f8fafc',
    border: '1px solid rgba(136, 85, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    padding: '12px 16px',
    fontSize: '14px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
}

const defaultOptions: ToastOptions = {
    duration: 4000,
    position: 'top-right',
}

/**
 * Notification Service for displaying toast notifications
 * Provides consistent styling and behavior across the app
 */
export const NotificationService = {
    /**
     * Show a success notification
     */
    success: (message: string, options?: ToastOptions) => {
        return toast.success(message, {
            ...defaultOptions,
            ...options,
            style: {
                ...baseStyle,
                borderColor: 'rgba(16, 185, 129, 0.3)',
            },
            iconTheme: {
                primary: '#10b981',
                secondary: '#f8fafc',
            },
        })
    },

    /**
     * Show an error notification
     */
    error: (message: string, options?: ToastOptions) => {
        return toast.error(message, {
            ...defaultOptions,
            duration: 5000,
            ...options,
            style: {
                ...baseStyle,
                borderColor: 'rgba(239, 68, 68, 0.3)',
            },
            iconTheme: {
                primary: '#ef4444',
                secondary: '#f8fafc',
            },
        })
    },

    /**
     * Show an info notification
     */
    info: (message: string, options?: ToastOptions) => {
        return toast(message, {
            ...defaultOptions,
            ...options,
            style: {
                ...baseStyle,
                borderColor: 'rgba(59, 130, 246, 0.3)',
            },
            icon: 'ℹ️',
        })
    },

    /**
     * Show a warning notification
     */
    warning: (message: string, options?: ToastOptions) => {
        return toast(message, {
            ...defaultOptions,
            ...options,
            style: {
                ...baseStyle,
                borderColor: 'rgba(245, 158, 11, 0.3)',
            },
            icon: '⚠️',
        })
    },

    /**
     * Show a loading notification (returns toast ID for dismissal)
     */
    loading: (message: string, options?: ToastOptions) => {
        return toast.loading(message, {
            ...defaultOptions,
            duration: Infinity,
            ...options,
            style: baseStyle,
        })
    },

    /**
     * Dismiss a specific toast by ID
     */
    dismiss: (toastId?: string) => {
        toast.dismiss(toastId)
    },

    /**
     * Show a promise-based notification
     */
    promise: <T,>(
        promise: Promise<T>,
        messages: {
            loading: string
            success: string | ((data: T) => string)
            error: string | ((err: unknown) => string)
        },
        options?: ToastOptions
    ) => {
        return toast.promise(promise, messages, {
            ...defaultOptions,
            ...options,
            style: baseStyle,
        })
    },

    /**
     * Show a custom notification with JSX content
     */
    custom: (content: React.ReactNode, options?: ToastOptions) => {
        return toast.custom(
            () => (
                <div
          style= { baseStyle }
          className = "flex items-center gap-3"
            >
            { content }
            </div>
        ),
        {
            ...defaultOptions,
            ...options,
        }
    )
  },

/**
 * Show transaction success notification with link
 */
transactionSuccess: (hash: string, ledger: number) => {
    return toast.custom(
        () => (
            <div
          style= {{
        ...baseStyle,
        borderColor: 'rgba(16, 185, 129, 0.3)',
    }}
className = "flex items-start gap-3"
    >
    <span className="text-emerald-400 text-xl" >✓</span>
        < div >
        <p className="font-semibold text-white" > Transaction Successful! </p>
            < p className = "text-xs text-slate-400 mt-1" > Ledger: { ledger } </p>
                < a
href = {`https://stellar.expert/explorer/testnet/tx/${hash}`}
target = "_blank"
rel = "noopener noreferrer"
className = "text-xs text-emerald-400 hover:text-emerald-300 underline mt-1 inline-block"
    >
    View on Stellar Expert →
</a>
    </div>
    </div>
      ),
{
    duration: 6000,
        position: 'top-right',
      }
    )
  },
}
