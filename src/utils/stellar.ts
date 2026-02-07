/**
 * Format a Stellar public key for display
 */
export function formatPublicKey(publicKey: string, chars = 4): string {
    if (!publicKey) return ''
    return `${publicKey.slice(0, chars)}...${publicKey.slice(-chars)}`
}

/**
 * Format XLM amount with proper decimals
 */
export function formatXLM(amount: string | number, decimals = 7): string {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount
    return num.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: decimals,
    })
}

/**
 * Convert stroops to XLM
 * 1 XLM = 10,000,000 stroops
 */
export function stroopsToXLM(stroops: string | number): number {
    const stroopsNum = typeof stroops === 'string' ? parseInt(stroops, 10) : stroops
    return stroopsNum / 10_000_000
}

/**
 * Convert XLM to stroops
 */
export function xlmToStroops(xlm: number): number {
    return Math.round(xlm * 10_000_000)
}

/**
 * Validate a Stellar public key
 */
export function isValidPublicKey(publicKey: string): boolean {
    if (!publicKey || publicKey.length !== 56) return false
    return publicKey.startsWith('G')
}

/**
 * Get network passphrase
 */
export function getNetworkPassphrase(network: string): string {
    switch (network.toLowerCase()) {
        case 'mainnet':
        case 'public':
            return 'Public Global Stellar Network ; September 2015'
        case 'testnet':
            return 'Test SDF Network ; September 2015'
        case 'futurenet':
            return 'Test SDF Future Network ; October 2022'
        default:
            return 'Test SDF Network ; September 2015'
    }
}

/**
 * Get Horizon server URL
 */
export function getHorizonUrl(network: string): string {
    switch (network.toLowerCase()) {
        case 'mainnet':
        case 'public':
            return 'https://horizon.stellar.org'
        case 'testnet':
            return 'https://horizon-testnet.stellar.org'
        case 'futurenet':
            return 'https://horizon-futurenet.stellar.org'
        default:
            return 'https://horizon-testnet.stellar.org'
    }
}
