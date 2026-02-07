/**
 * Stellar Testnet Configuration Constants
 */

/** Stellar Testnet Horizon server URL */
export const HORIZON_TESTNET_URL = 'https://horizon-testnet.stellar.org'

/** Stellar Testnet network passphrase */
export const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015'

/** Stellar Friendbot URL for funding testnet accounts */
export const FRIENDBOT_URL = 'https://friendbot.stellar.org'

/** Stellar Expert explorer base URL for testnet */
export const STELLAR_EXPERT_TESTNET_URL = 'https://stellar.expert/explorer/testnet'

/** Base transaction fee in stroops (1 stroop = 0.0000001 XLM) */
export const BASE_FEE = '100'

/** Transaction timeout in seconds */
export const TRANSACTION_TIMEOUT = 180

/** Minimum XLM amount that can be sent */
export const MIN_XLM_AMOUNT = 0.0000001

/** Minimum XLM required to create a new account */
export const MIN_ACCOUNT_BALANCE = 1

/** XLM precision (7 decimal places) */
export const XLM_DECIMALS = 7

/** Balance auto-refresh interval in milliseconds */
export const BALANCE_REFRESH_INTERVAL = 10000

/** Wallet connection timeout in milliseconds */
export const WALLET_TIMEOUT = 2000

/** Maximum memo length for text memos */
export const MAX_MEMO_LENGTH = 28

/**
 * Stellar address validation regex
 * Matches: G followed by 55 alphanumeric characters (base32)
 */
export const STELLAR_ADDRESS_REGEX = /^G[A-Z2-7]{55}$/

/**
 * Application metadata
 */
export const APP_CONFIG = {
    name: 'Stellar Lumina Wallet',
    version: '1.0.0',
    network: 'testnet',
    description: 'A modern Stellar blockchain wallet for seamless transactions',
} as const

/**
 * External links
 */
export const EXTERNAL_LINKS = {
    freighter: 'https://www.freighter.app/',
    stellarOrg: 'https://stellar.org',
    stellarDocs: 'https://developers.stellar.org/',
    stellarExpertTestnet: 'https://stellar.expert/explorer/testnet',
    friendbot: 'https://friendbot.stellar.org/',
    github: 'https://github.com',
} as const

/**
 * Tooltip content for educational purposes
 */
export const TOOLTIPS = {
    publicKey: 'Your Stellar public key (starts with G) is like your account number. Share it to receive payments.',
    secretKey: 'Never share your secret key! It gives full access to your account.',
    memo: 'An optional message attached to the transaction. Some exchanges require this.',
    xlm: 'XLM (Lumens) is the native cryptocurrency of the Stellar network.',
    testnet: 'Testnet is a sandbox environment for testing. Testnet XLM has no real value.',
    friendbot: 'Friendbot is a free service that funds testnet accounts with 10,000 XLM.',
    transaction: 'Transactions on Stellar typically settle in 3-5 seconds.',
    minBalance: 'New Stellar accounts require a minimum of 1 XLM to be activated.',
    fee: 'Stellar transaction fees are extremely low, typically 0.00001 XLM.',
} as const
