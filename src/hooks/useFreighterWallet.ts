import { useState, useCallback, useEffect, useRef } from 'react'
import {
    isConnected,
    getPublicKey,
    isAllowed,
    setAllowed,
} from '@stellar/freighter-api'

// Storage key for disconnect state
const DISCONNECT_KEY = 'lumina_wallet_disconnected'

/**
 * State interface for the Freighter wallet hook
 */
export interface FreighterWalletState {
    /** Whether the wallet is currently connected */
    isConnected: boolean
    /** The user's Stellar public key (null if not connected) */
    publicKey: string | null
    /** Loading state during wallet operations */
    isLoading: boolean
    /** Error message from the last failed operation */
    error: string | null
}

/**
 * Return type for the useFreighterWallet hook
 */
export interface UseFreighterWalletReturn extends FreighterWalletState {
    /** Whether Freighter extension is installed in the browser */
    isFreighterInstalled: boolean
    /** Connect to Freighter wallet and request access */
    connect: () => Promise<boolean>
    /** Disconnect from the wallet (clears local state) */
    disconnect: () => void
    /** Clear any existing error */
    clearError: () => void
}

/**
 * Custom hook for managing Freighter wallet connection
 * 
 * @example
 * ```tsx
 * const { isConnected, publicKey, connect, disconnect, isLoading, error } = useFreighterWallet()
 * 
 * return (
 *   <button onClick={connect} disabled={isLoading}>
 *     {isConnected ? `Connected: ${publicKey}` : 'Connect Wallet'}
 *   </button>
 * )
 * ```
 */
export function useFreighterWallet(): UseFreighterWalletReturn {
    const [state, setState] = useState<FreighterWalletState>({
        isConnected: false,
        publicKey: null,
        isLoading: true,
        error: null,
    })

    const [isFreighterInstalled, setIsFreighterInstalled] = useState<boolean>(false)

    // Track if user has manually disconnected (persists across refreshes)
    const userDisconnectedRef = useRef<boolean>(
        typeof window !== 'undefined' && localStorage.getItem(DISCONNECT_KEY) === 'true'
    )

    /**
     * Check if Freighter extension is installed
     */
    const checkFreighterInstalled = useCallback(async (): Promise<boolean> => {
        try {
            // Add timeout to handle cases where Freighter is not responding
            const timeoutPromise = new Promise<boolean>((resolve) => {
                setTimeout(() => resolve(false), 2000)
            })

            const checkPromise = (async () => {
                const result = await isConnected()
                // Handle both old API (object) and new API (boolean) return types
                return typeof result === 'boolean' ? true : result !== undefined
            })()

            return await Promise.race([checkPromise, timeoutPromise])
        } catch {
            return false
        }
    }, [])

    /**
     * Check current connection status on mount
     */
    const checkConnectionStatus = useCallback(async (): Promise<void> => {
        // If user manually disconnected, don't auto-reconnect
        if (userDisconnectedRef.current) {
            setState(prev => ({
                ...prev,
                isConnected: false,
                publicKey: null,
                isLoading: false,
            }))
            return
        }

        try {
            const installed = await checkFreighterInstalled()
            setIsFreighterInstalled(installed)

            if (!installed) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: null,
                }))
                return
            }

            const connectedResult = await isConnected()
            const allowedResult = await isAllowed()

            // Handle both old and new API formats
            const isWalletConnected = typeof connectedResult === 'boolean'
                ? connectedResult
                : (connectedResult as { isConnected?: boolean })?.isConnected ?? false
            const isWalletAllowed = typeof allowedResult === 'boolean'
                ? allowedResult
                : (allowedResult as { isAllowed?: boolean })?.isAllowed ?? false

            if (isWalletConnected && isWalletAllowed) {
                const publicKeyResult = await getPublicKey()

                // Handle both old and new API formats
                const pubKey = typeof publicKeyResult === 'string'
                    ? publicKeyResult
                    : (publicKeyResult as { publicKey?: string })?.publicKey ?? null

                setState({
                    isConnected: true,
                    publicKey: pubKey,
                    isLoading: false,
                    error: null,
                })
            } else {
                setState(prev => ({
                    ...prev,
                    isConnected: false,
                    publicKey: null,
                    isLoading: false,
                }))
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to check wallet connection'
            console.error('Error checking wallet connection:', err)
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: errorMessage,
            }))
        }
    }, [checkFreighterInstalled])

    /**
     * Connect to Freighter wallet
     * @returns Promise<boolean> - true if connection successful, false otherwise
     */
    const connect = useCallback(async (): Promise<boolean> => {
        // Clear disconnect flag when user explicitly connects
        userDisconnectedRef.current = false
        localStorage.removeItem(DISCONNECT_KEY)

        // Clear previous errors
        setState(prev => ({ ...prev, isLoading: true, error: null }))

        try {
            const installed = await checkFreighterInstalled()
            setIsFreighterInstalled(installed)

            if (!installed) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: 'Freighter wallet is not installed. Please install it from freighter.app',
                }))
                // Open Freighter website in new tab
                window.open('https://www.freighter.app/', '_blank')
                return false
            }

            // Request access to the wallet
            await setAllowed()

            // Get the public key
            const publicKeyResult = await getPublicKey()

            // Handle both old and new API formats
            const pubKey = typeof publicKeyResult === 'string'
                ? publicKeyResult
                : (publicKeyResult as { publicKey?: string })?.publicKey ?? null

            if (pubKey) {
                setState({
                    isConnected: true,
                    publicKey: pubKey,
                    isLoading: false,
                    error: null,
                })
                return true
            } else {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: 'Failed to retrieve public key. Please try again.',
                }))
                return false
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet'
            console.error('Error connecting wallet:', err)
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: errorMessage,
            }))
            return false
        }
    }, [checkFreighterInstalled])

    /**
     * Disconnect from the wallet
     * Sets a flag to prevent auto-reconnection on page refresh
     */
    const disconnect = useCallback((): void => {
        // Set disconnect flag to prevent auto-reconnection
        userDisconnectedRef.current = true
        localStorage.setItem(DISCONNECT_KEY, 'true')

        setState({
            isConnected: false,
            publicKey: null,
            isLoading: false,
            error: null,
        })
    }, [])

    /**
     * Clear any existing error
     */
    const clearError = useCallback((): void => {
        setState(prev => ({ ...prev, error: null }))
    }, [])

    // Check connection status on mount
    useEffect(() => {
        checkConnectionStatus()
    }, [checkConnectionStatus])

    return {
        ...state,
        isFreighterInstalled,
        connect,
        disconnect,
        clearError,
    }
}
