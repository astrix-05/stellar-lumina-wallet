import { useState, useCallback, useEffect, useRef } from 'react'
import * as StellarSdk from 'stellar-sdk'

/** Stellar Testnet Horizon server URL */
const HORIZON_TESTNET_URL = 'https://horizon-testnet.stellar.org'

/** Auto-refresh interval in milliseconds (10 seconds) */
const REFRESH_INTERVAL = 10000

/**
 * State interface for the balance fetcher hook
 */
export interface BalanceFetcherState {
    /** XLM balance as a string (null if not fetched or account doesn't exist) */
    balance: string | null
    /** Loading state during balance fetch */
    isLoading: boolean
    /** Error message from the last failed fetch */
    error: string | null
}

/**
 * Return type for the useBalanceFetcher hook
 */
export interface UseBalanceFetcherReturn extends BalanceFetcherState {
    /** Manually trigger a balance refresh */
    refetchBalance: () => Promise<void>
}

/**
 * Custom hook for fetching XLM balance from Stellar Testnet
 * 
 * Features:
 * - Connects to Stellar Testnet Horizon server
 * - Fetches XLM (native) balance for a given public key
 * - Auto-refreshes balance every 10 seconds when wallet is connected
 * - Handles accounts that don't exist yet (not funded)
 * 
 * @param publicKey - The Stellar public key to fetch balance for (null if not connected)
 * 
 * @example
 * ```tsx
 * const { balance, isLoading, error, refetchBalance } = useBalanceFetcher(publicKey)
 * 
 * return (
 *   <div>
 *     {isLoading ? 'Loading...' : `Balance: ${balance} XLM`}
 *     <button onClick={refetchBalance}>Refresh</button>
 *   </div>
 * )
 * ```
 */
export function useBalanceFetcher(publicKey: string | null): UseBalanceFetcherReturn {
    const [state, setState] = useState<BalanceFetcherState>({
        balance: null,
        isLoading: false,
        error: null,
    })

    // Use ref to store the server instance to avoid recreating it
    const serverRef = useRef<StellarSdk.Horizon.Server | null>(null)

    // Initialize Horizon server
    if (!serverRef.current) {
        serverRef.current = new StellarSdk.Horizon.Server(HORIZON_TESTNET_URL)
    }

    /**
     * Fetch the XLM balance for the given public key
     */
    const fetchBalance = useCallback(async (): Promise<void> => {
        if (!publicKey) {
            setState({
                balance: null,
                isLoading: false,
                error: null,
            })
            return
        }

        setState(prev => ({ ...prev, isLoading: true, error: null }))

        try {
            const server = serverRef.current!
            const account = await server.loadAccount(publicKey)

            // Find native XLM balance
            const nativeBalance = account.balances.find(
                (balance): balance is StellarSdk.Horizon.HorizonApi.BalanceLineNative =>
                    balance.asset_type === 'native'
            )

            if (nativeBalance) {
                setState({
                    balance: nativeBalance.balance,
                    isLoading: false,
                    error: null,
                })
            } else {
                setState({
                    balance: '0',
                    isLoading: false,
                    error: null,
                })
            }
        } catch (err) {
            // Handle account not found (not funded yet)
            if (err instanceof StellarSdk.NotFoundError) {
                setState({
                    balance: null,
                    isLoading: false,
                    error: 'Account not found. This account may not be funded yet. Send at least 1 XLM to activate it.',
                })
                return
            }

            // Handle network errors
            if (err instanceof Error && err.message.includes('Network')) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: 'Network error. Please check your connection and try again.',
                }))
                return
            }

            // Handle other errors
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch balance'
            console.error('Error fetching balance:', err)
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: errorMessage,
            }))
        }
    }, [publicKey])

    /**
     * Manual refetch function exposed to consumers
     */
    const refetchBalance = useCallback(async (): Promise<void> => {
        await fetchBalance()
    }, [fetchBalance])

    // Fetch balance when public key changes
    useEffect(() => {
        fetchBalance()
    }, [fetchBalance])

    // Set up auto-refresh interval when wallet is connected
    useEffect(() => {
        if (!publicKey) {
            return
        }

        const intervalId = setInterval(() => {
            fetchBalance()
        }, REFRESH_INTERVAL)

        // Cleanup interval on unmount or when publicKey changes
        return () => {
            clearInterval(intervalId)
        }
    }, [publicKey, fetchBalance])

    return {
        ...state,
        refetchBalance,
    }
}
