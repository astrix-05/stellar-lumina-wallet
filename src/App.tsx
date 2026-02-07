import { StarField, StellarLogo, WalletConnect, BalanceCard, SendTransaction, ErrorBoundary } from './components'
import { useFreighterWallet, useBalanceFetcher } from './hooks'
import { getAccountLink } from './utils'

function App() {
    const { isConnected, publicKey } = useFreighterWallet()
    const { balance, refetchBalance } = useBalanceFetcher(publicKey)

    return (
        <ErrorBoundary>
            <div className="min-h-screen relative overflow-hidden flex flex-col">
                {/* Animated Star Background */}
                <StarField />

                {/* Gradient Orbs */}
                <div className="fixed top-1/4 -left-32 w-96 h-96 bg-cosmic-500/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
                <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-stellar-500/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cosmic-600/10 rounded-full blur-[150px] pointer-events-none" />

                {/* Header */}
                <header className="relative z-10 px-4 sm:px-6 py-4 border-b border-slate-800/50 backdrop-blur-sm">
                    <nav className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                        {/* Logo & Title */}
                        <div className="flex items-center gap-3">
                            <StellarLogo className="w-9 h-9 sm:w-10 sm:h-10" />
                            <div className="hidden sm:block">
                                <h1 className="text-lg sm:text-xl font-bold gradient-text leading-tight">
                                    Stellar Lumina Wallet
                                </h1>
                                <p className="text-xs text-slate-500">Testnet</p>
                            </div>
                            <span className="sm:hidden text-lg font-bold gradient-text">Lumina</span>
                        </div>

                        {/* Wallet Connect */}
                        <WalletConnect />
                    </nav>
                </header>

                {/* Main Content */}
                <main className="relative z-10 flex-1 px-4 sm:px-6 py-8 sm:py-12">
                    <div className="max-w-6xl mx-auto">
                        {!isConnected ? (
                            // Not Connected State
                            <div className="text-center py-16 sm:py-24">
                                <div className="relative mb-8 inline-block">
                                    <div className="absolute inset-0 bg-gradient-to-r from-cosmic-500 to-stellar-500 rounded-full blur-xl opacity-30 animate-pulse-slow" />
                                    <StellarLogo className="w-20 h-20 sm:w-28 sm:h-28 relative animate-float" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-white">
                                    Welcome to <span className="gradient-text">Lumina</span>
                                </h2>
                                <p className="text-slate-400 text-lg max-w-md mx-auto mb-8">
                                    Connect your Freighter wallet to start sending and receiving XLM on Stellar Testnet.
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
                                    {[
                                        { icon: '⚡', title: 'Fast', desc: '3-5 second transactions' },
                                        { icon: '💎', title: 'Low Fees', desc: 'Fraction of a cent' },
                                        { icon: '🔐', title: 'Secure', desc: 'Freighter signing' },
                                    ].map((item, i) => (
                                        <div key={i} className="glass p-4 rounded-xl text-center">
                                            <span className="text-2xl mb-2 block">{item.icon}</span>
                                            <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                                            <p className="text-xs text-slate-400">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            // Connected State - Wallet Dashboard
                            <div className="space-y-8">
                                {/* Dashboard Header */}
                                <div className="text-center sm:text-left">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                                        Your Wallet
                                    </h2>
                                    <p className="text-slate-400">
                                        Manage your XLM on Stellar Testnet
                                    </p>
                                </div>

                                {/* Dashboard Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                                    {/* Balance Card */}
                                    <div>
                                        <h3 className="text-sm font-medium text-slate-400 mb-3 px-1">Balance</h3>
                                        <BalanceCard publicKey={publicKey} />
                                    </div>

                                    {/* Send Transaction */}
                                    <div>
                                        <h3 className="text-sm font-medium text-slate-400 mb-3 px-1">Send</h3>
                                        <SendTransaction
                                            publicKey={publicKey}
                                            balance={balance}
                                            onSuccess={refetchBalance}
                                        />
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="glass rounded-2xl p-6">
                                    <h3 className="text-sm font-medium text-slate-400 mb-4">Quick Actions</h3>
                                    <div className="flex flex-wrap gap-3">
                                        <a
                                            href={`https://friendbot.stellar.org?addr=${publicKey}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                      inline-flex items-center gap-2 px-4 py-2.5
                      bg-emerald-500/10 border border-emerald-500/20
                      rounded-xl text-sm text-emerald-400
                      hover:bg-emerald-500/20 hover:border-emerald-500/30
                      transition-all duration-200
                    "
                                        >
                                            <span>🚰</span>
                                            Fund with Friendbot
                                        </a>
                                        <a
                                            href={getAccountLink(publicKey!, 'testnet')}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                      inline-flex items-center gap-2 px-4 py-2.5
                      bg-stellar-500/10 border border-stellar-500/20
                      rounded-xl text-sm text-stellar-400
                      hover:bg-stellar-500/20 hover:border-stellar-500/30
                      transition-all duration-200
                    "
                                        >
                                            <span>🔍</span>
                                            View on Stellar Expert
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* Footer */}
                <footer className="relative z-10 px-4 sm:px-6 py-6 border-t border-slate-800/50 backdrop-blur-sm">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            {/* Links */}
                            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
                                <a
                                    href="https://friendbot.stellar.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                                >
                                    Testnet Faucet
                                </a>
                                <a
                                    href="https://stellar.expert/explorer/testnet"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-stellar-400 transition-colors"
                                >
                                    Stellar Expert
                                </a>
                                <a
                                    href="https://developers.stellar.org/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-cosmic-400 transition-colors"
                                >
                                    Docs
                                </a>
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                                >
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                    GitHub
                                </a>
                            </div>

                            {/* Copyright */}
                            <p className="text-slate-500 text-sm text-center sm:text-right">
                                © 2026 Lumina Wallet • Built on{' '}
                                <a
                                    href="https://stellar.org"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-stellar-400 hover:text-stellar-300 transition-colors"
                                >
                                    Stellar
                                </a>
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </ErrorBoundary>
    )
}

export default App
