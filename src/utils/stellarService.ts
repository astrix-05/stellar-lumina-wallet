import * as StellarSdk from 'stellar-sdk'
import { signTransaction } from '@stellar/freighter-api'

/** Stellar Testnet configuration */
const HORIZON_TESTNET_URL = 'https://horizon-testnet.stellar.org'
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET

/** Base fee for transactions (in stroops) */
const BASE_FEE = '100'

/**
 * Result of a successful transaction
 */
export interface TransactionSuccess {
    success: true
    hash: string
    ledger: number
    resultXdr: string
}

/**
 * Result of a failed transaction
 */
export interface TransactionError {
    success: false
    error: string
    errorCode?: string
}

/**
 * Union type for transaction result
 */
export type TransactionResult = TransactionSuccess | TransactionError

/**
 * Parameters for sending an XLM transaction
 */
export interface SendXLMParams {
    /** Source account public key */
    sourcePublicKey: string
    /** Destination account address */
    destinationAddress: string
    /** Amount of XLM to send (as string, e.g., "10.5") */
    amount: string
    /** Optional memo for the transaction */
    memo?: string
}

/**
 * Validate a Stellar public key
 */
function isValidPublicKey(publicKey: string): boolean {
    try {
        StellarSdk.StrKey.decodeEd25519PublicKey(publicKey)
        return true
    } catch {
        return false
    }
}

/**
 * Validate the amount format
 */
function isValidAmount(amount: string): boolean {
    const num = parseFloat(amount)
    return !isNaN(num) && num > 0 && num <= 100000000000 // Max supply check
}

/**
 * Send XLM from source to destination using Freighter wallet for signing
 * 
 * @param params - Transaction parameters
 * @returns Promise<TransactionResult> - Success with hash or error details
 * 
 * @example
 * ```tsx
 * const result = await sendXLMTransaction({
 *   sourcePublicKey: 'GABC...',
 *   destinationAddress: 'GXYZ...',
 *   amount: '10.5',
 *   memo: 'Payment for services'
 * })
 * 
 * if (result.success) {
 *   console.log('Transaction hash:', result.hash)
 * } else {
 *   console.error('Error:', result.error)
 * }
 * ```
 */
export async function sendXLMTransaction(params: SendXLMParams): Promise<TransactionResult> {
    const { sourcePublicKey, destinationAddress, amount, memo } = params

    // Validate source public key
    if (!sourcePublicKey || !isValidPublicKey(sourcePublicKey)) {
        return {
            success: false,
            error: 'Invalid source public key',
            errorCode: 'INVALID_SOURCE',
        }
    }

    // Validate destination address
    if (!destinationAddress || !isValidPublicKey(destinationAddress)) {
        return {
            success: false,
            error: 'Invalid destination address',
            errorCode: 'INVALID_DESTINATION',
        }
    }

    // Validate amount
    if (!amount || !isValidAmount(amount)) {
        return {
            success: false,
            error: 'Invalid amount. Must be a positive number.',
            errorCode: 'INVALID_AMOUNT',
        }
    }

    // Prevent sending to self
    if (sourcePublicKey === destinationAddress) {
        return {
            success: false,
            error: 'Cannot send to your own account',
            errorCode: 'SELF_TRANSFER',
        }
    }

    try {
        // Initialize Horizon server
        const server = new StellarSdk.Horizon.Server(HORIZON_TESTNET_URL)

        // Load source account
        let sourceAccount
        try {
            sourceAccount = await server.loadAccount(sourcePublicKey)
        } catch (err) {
            if (err instanceof StellarSdk.NotFoundError) {
                return {
                    success: false,
                    error: 'Source account not found. Please fund your account first.',
                    errorCode: 'SOURCE_NOT_FOUND',
                }
            }
            throw err
        }

        // Check if destination exists (for create account vs payment)
        let destinationExists = true
        try {
            await server.loadAccount(destinationAddress)
        } catch (err) {
            if (err instanceof StellarSdk.NotFoundError) {
                destinationExists = false
            } else {
                throw err
            }
        }

        // Build the transaction
        const transactionBuilder = new StellarSdk.TransactionBuilder(sourceAccount, {
            fee: BASE_FEE,
            networkPassphrase: NETWORK_PASSPHRASE,
        })

        // Add appropriate operation based on whether destination exists
        if (destinationExists) {
            // Payment to existing account
            transactionBuilder.addOperation(
                StellarSdk.Operation.payment({
                    destination: destinationAddress,
                    asset: StellarSdk.Asset.native(),
                    amount: amount,
                })
            )
        } else {
            // Create account for new destination (requires at least 1 XLM)
            const amountNum = parseFloat(amount)
            if (amountNum < 1) {
                return {
                    success: false,
                    error: 'Destination account does not exist. Minimum 1 XLM required to create a new account.',
                    errorCode: 'INSUFFICIENT_FOR_CREATE',
                }
            }
            transactionBuilder.addOperation(
                StellarSdk.Operation.createAccount({
                    destination: destinationAddress,
                    startingBalance: amount,
                })
            )
        }

        // Add memo if provided
        if (memo) {
            transactionBuilder.addMemo(StellarSdk.Memo.text(memo.slice(0, 28))) // Max 28 bytes for text memo
        }

        // Set timeout and build transaction
        const transaction = transactionBuilder
            .setTimeout(180) // 3 minutes
            .build()

        // Convert to XDR for Freighter signing
        const transactionXDR = transaction.toXDR()

        // Sign with Freighter
        let signedTransactionXDR: string
        try {
            const signResult = await signTransaction(transactionXDR, {
                networkPassphrase: NETWORK_PASSPHRASE,
            })

            // Handle both old and new API formats
            signedTransactionXDR = typeof signResult === 'string'
                ? signResult
                : (signResult as { signedTxXdr?: string })?.signedTxXdr ?? ''

            if (!signedTransactionXDR) {
                return {
                    success: false,
                    error: 'Transaction signing was cancelled or failed',
                    errorCode: 'SIGNING_FAILED',
                }
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to sign transaction'

            // Check for user rejection
            if (errorMessage.includes('User declined')) {
                return {
                    success: false,
                    error: 'Transaction was rejected by user',
                    errorCode: 'USER_REJECTED',
                }
            }

            return {
                success: false,
                error: `Signing error: ${errorMessage}`,
                errorCode: 'SIGNING_ERROR',
            }
        }

        // Parse the signed transaction
        const signedTransaction = StellarSdk.TransactionBuilder.fromXDR(
            signedTransactionXDR,
            NETWORK_PASSPHRASE
        )

        // Submit to Stellar network
        const result = await server.submitTransaction(signedTransaction as StellarSdk.Transaction)

        return {
            success: true,
            hash: result.hash,
            ledger: result.ledger,
            resultXdr: result.result_xdr,
        }

    } catch (err) {
        console.error('Transaction error:', err)

        // Handle specific Stellar errors
        if (err instanceof StellarSdk.BadResponseError) {
            const extras = (err as unknown as { response?: { data?: { extras?: { result_codes?: { operations?: string[] } } } } })
                .response?.data?.extras?.result_codes

            if (extras?.operations) {
                const opError = extras.operations[0]

                switch (opError) {
                    case 'op_underfunded':
                        return {
                            success: false,
                            error: 'Insufficient balance for this transaction',
                            errorCode: 'UNDERFUNDED',
                        }
                    case 'op_no_destination':
                        return {
                            success: false,
                            error: 'Destination account does not exist',
                            errorCode: 'NO_DESTINATION',
                        }
                    case 'op_low_reserve':
                        return {
                            success: false,
                            error: 'Transaction would leave account below minimum reserve',
                            errorCode: 'LOW_RESERVE',
                        }
                    default:
                        return {
                            success: false,
                            error: `Transaction failed: ${opError}`,
                            errorCode: opError,
                        }
                }
            }
        }

        // Generic error handling
        const errorMessage = err instanceof Error ? err.message : 'Transaction failed'
        return {
            success: false,
            error: errorMessage,
            errorCode: 'UNKNOWN_ERROR',
        }
    }
}

/**
 * Get the Stellar Expert link for a transaction
 */
export function getTransactionLink(hash: string, network: 'testnet' | 'mainnet' = 'testnet'): string {
    const baseUrl = network === 'testnet'
        ? 'https://stellar.expert/explorer/testnet/tx'
        : 'https://stellar.expert/explorer/public/tx'
    return `${baseUrl}/${hash}`
}

/**
 * Get the Stellar Expert link for an account
 */
export function getAccountLink(publicKey: string, network: 'testnet' | 'mainnet' = 'testnet'): string {
    const baseUrl = network === 'testnet'
        ? 'https://stellar.expert/explorer/testnet/account'
        : 'https://stellar.expert/explorer/public/account'
    return `${baseUrl}/${publicKey}`
}
