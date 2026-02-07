import { useState, useCallback, useEffect } from 'react'
import {
    isConnected,
    getPublicKey,
    isAllowed,
    setAllowed,
    getNetwork,
} from '@stellar/freighter-api'
import toast from 'react-hot-toast'

export interface WalletState {
    isConnected: boolean
    isFreighterInstalled: boolean
    publicKey: string | null
    network: string | null
    isLoading: boolean
}

export function useWallet() {
    const [walletState, setWalletState] = useState<WalletState>({
        isConnected: false,
        isFreighterInstalled: false,
        publicKey: null,
        network: null,
        isLoading: true,
    })

    const checkFreighterInstalled = useCallback(async () => {
        try {
            // Add timeout to handle cases where Freighter is not responding
            const timeoutPromise = new Promise<boolean>((resolve) => {
                setTimeout(() => resolve(false), 2000)
            })

            const checkPromise = (async () => {
                const result = await isConnected()
                // If result is false, Freighter might not be installed
                return typeof result === 'boolean' ? result : true
            })()

            return await Promise.race([checkPromise, timeoutPromise])
        } catch {
            return false
        }
    }, [])

    const checkConnection = useCallback(async () => {
        try {
            const installed = await checkFreighterInstalled()

            if (!installed) {
                setWalletState(prev => ({
                    ...prev,
                    isFreighterInstalled: false,
                    isLoading: false,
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
                const networkResult = await getNetwork()

                // Handle both old and new API formats
                const pubKey = typeof publicKeyResult === 'string'
                    ? publicKeyResult
                    : (publicKeyResult as { publicKey?: string })?.publicKey ?? null
                const network = typeof networkResult === 'string'
                    ? networkResult
                    : (networkResult as { network?: string })?.network ?? null

                setWalletState({
                    isConnected: true,
                    isFreighterInstalled: true,
                    publicKey: pubKey,
                    network: network,
                    isLoading: false,
                })
            } else {
                setWalletState(prev => ({
                    ...prev,
                    isFreighterInstalled: true,
                    isConnected: false,
                    isLoading: false,
                }))
            }
        } catch (error) {
            console.error('Error checking wallet connection:', error)
            setWalletState(prev => ({
                ...prev,
                isLoading: false,
            }))
        }
    }, [checkFreighterInstalled])

    const connect = useCallback(async () => {
        try {
            setWalletState(prev => ({ ...prev, isLoading: true }))

            const installed = await checkFreighterInstalled()

            if (!installed) {
                toast.error('Freighter wallet is not installed. Please install it to continue.')
                window.open('https://www.freighter.app/', '_blank')
                setWalletState(prev => ({ ...prev, isLoading: false }))
                return false
            }

            await setAllowed()
            const publicKeyResult = await getPublicKey()
            const networkResult = await getNetwork()

            // Handle both old and new API formats
            const pubKey = typeof publicKeyResult === 'string'
                ? publicKeyResult
                : (publicKeyResult as { publicKey?: string })?.publicKey ?? null
            const network = typeof networkResult === 'string'
                ? networkResult
                : (networkResult as { network?: string })?.network ?? null

            if (pubKey) {
                setWalletState({
                    isConnected: true,
                    isFreighterInstalled: true,
                    publicKey: pubKey,
                    network: network,
                    isLoading: false,
                })
                toast.success('Wallet connected successfully!')
                return true
            } else {
                toast.error('Failed to connect wallet. Please try again.')
                setWalletState(prev => ({ ...prev, isLoading: false }))
                return false
            }
        } catch (error) {
            console.error('Error connecting wallet:', error)
            toast.error('Failed to connect wallet. Please try again.')
            setWalletState(prev => ({ ...prev, isLoading: false }))
            return false
        }
    }, [checkFreighterInstalled])

    const disconnect = useCallback(() => {
        setWalletState({
            isConnected: false,
            isFreighterInstalled: true,
            publicKey: null,
            network: null,
            isLoading: false,
        })
        toast.success('Wallet disconnected')
    }, [])

    const formatAddress = useCallback((address: string | null, chars = 4) => {
        if (!address) return ''
        return `${address.slice(0, chars)}...${address.slice(-chars)}`
    }, [])

    useEffect(() => {
        checkConnection()
    }, [checkConnection])

    return {
        ...walletState,
        connect,
        disconnect,
        formatAddress,
        checkConnection,
    }
}
