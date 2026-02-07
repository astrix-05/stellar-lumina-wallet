import { WalletConnect, BalanceCard, SendTransaction, ErrorBoundary } from './components'
import { useFreighterWallet, useBalanceFetcher } from './hooks'
import { getAccountLink } from './utils'
import { Toaster } from 'react-hot-toast'

function App() {
    const { isConnected, publicKey } = useFreighterWallet()
    const { balance, refetchBalance } = useBalanceFetcher(publicKey)

    const copyAddress = () => {
        if (publicKey) {
            navigator.clipboard.writeText(publicKey)
        }
    }

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-black text-white flex flex-col">
                {/* toast notifications */}
                <Toaster
                    position="top-center"
                    toastOptions={{
                        style: {
                            background: '#111',
                            color: '#fff',
                            border: '1px solid #222',
                            fontSize: '0.875rem',
                        },
                        success: {
                            iconTheme: { primary: '#22c55e', secondary: '#000' },
                        },
                        error: {
                            iconTheme: { primary: '#ef4444', secondary: '#000' },
                        },
                    }}
                />

                {/* header */}
                <header className="px-6 py-4 border-b border-neutral-800">
                    <nav className="max-w-4xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center bg-neutral-900">
                                <span className="text-sm">✦</span>
                            </div>
                            <div>
                                <span className="text-sm font-medium tracking-tight">lumina</span>
                                <span className="ml-2 tag">testnet</span>
                            </div>
                        </div>
                        <WalletConnect />
                    </nav>
                </header>

                {/* main */}
                <main className="flex-1 px-6 py-10">
                    <div className="max-w-4xl mx-auto">
                        {!isConnected ? (
                            // welcome screen
                            <div className="text-center py-16 animate-fadeIn">
                                <div className="mb-8">
                                    <div className="w-16 h-16 mx-auto rounded-full border border-neutral-700 flex items-center justify-center bg-neutral-900 mb-6">
                                        <span className="text-2xl">✦</span>
                                    </div>
                                    <h1 className="text-2xl font-medium mb-3 tracking-tight">welcome to lumina</h1>
                                    <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
                                        a simple wallet for stellar testnet. connect your freighter wallet to get started.
                                    </p>
                                </div>

                                {/* getting started steps */}
                                <div className="max-w-sm mx-auto mt-12 text-left space-y-4">
                                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-4">getting started</p>

                                    <div className="flex gap-3 p-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors">
                                        <span className="text-neutral-500">1.</span>
                                        <div>
                                            <p className="text-sm">install freighter wallet</p>
                                            <a
                                                href="https://freighter.app"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs text-neutral-500 hover:text-white"
                                            >
                                                freighter.app →
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 p-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors">
                                        <span className="text-neutral-500">2.</span>
                                        <div>
                                            <p className="text-sm">switch to testnet in settings</p>
                                            <p className="text-xs text-neutral-500">freighter → settings → network</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 p-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors">
                                        <span className="text-neutral-500">3.</span>
                                        <div>
                                            <p className="text-sm">click connect wallet above</p>
                                            <p className="text-xs text-neutral-500">approve the connection in freighter</p>
                                        </div>
                                    </div>
                                </div>

                                {/* stats */}
                                <div className="flex justify-center gap-12 mt-16 text-xs">
                                    <div className="text-center">
                                        <span className="block text-neutral-400 mb-1">speed</span>
                                        <span className="text-neutral-600">3-5 seconds</span>
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-neutral-400 mb-1">fees</span>
                                        <span className="text-neutral-600">~0.00001 xlm</span>
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-neutral-400 mb-1">network</span>
                                        <span className="text-neutral-600">stellar testnet</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // wallet dashboard
                            <div className="space-y-8 animate-fadeIn">
                                {/* wallet address header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="status-dot" />
                                            <span className="text-xs text-neutral-500">connected</span>
                                        </div>
                                        <button
                                            onClick={copyAddress}
                                            className="group flex items-center gap-2 text-xs text-neutral-400 font-mono hover:text-white transition-colors"
                                            title="click to copy address"
                                        >
                                            {publicKey?.slice(0, 8)}...{publicKey?.slice(-8)}
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px]">
                                                copy
                                            </span>
                                        </button>
                                    </div>
                                    <a
                                        href={getAccountLink(publicKey!, 'testnet')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs px-3 py-1.5 border border-neutral-800 rounded-lg hover:border-neutral-600 transition-colors inline-flex items-center gap-1.5"
                                    >
                                        view on explorer
                                        <span className="text-neutral-600">↗</span>
                                    </a>
                                </div>

                                {/* main cards */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="text-xs text-neutral-500 mb-3 flex items-center gap-2">
                                            balance
                                            <span className="text-[10px] text-neutral-600">(auto-refreshes)</span>
                                        </h3>
                                        <BalanceCard publicKey={publicKey} />
                                    </div>
                                    <div>
                                        <h3 className="text-xs text-neutral-500 mb-3">send xlm</h3>
                                        <SendTransaction
                                            publicKey={publicKey}
                                            balance={balance}
                                            onSuccess={refetchBalance}
                                        />
                                    </div>
                                </div>

                                {/* quick actions */}
                                <div className="pt-6 border-t border-neutral-800">
                                    <h3 className="text-xs text-neutral-500 mb-4">need testnet xlm?</h3>
                                    <a
                                        href={`https://friendbot.stellar.org?addr=${publicKey}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm px-4 py-2.5 border border-neutral-800 rounded-lg hover:border-neutral-600 hover:bg-neutral-900 transition-all"
                                    >
                                        <span>💧</span>
                                        get free testnet xlm from friendbot
                                        <span className="text-neutral-600">→</span>
                                    </a>
                                    <p className="text-xs text-neutral-600 mt-2">
                                        friendbot gives 10,000 xlm per request — it's free for testing!
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* footer */}
                <footer className="px-6 py-4 border-t border-neutral-800">
                    <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
                        <div className="flex items-center gap-4">
                            <a href="https://stellar.org" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                                stellar.org
                            </a>
                            <span className="text-neutral-800">•</span>
                            <a href="https://freighter.app" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                                freighter
                            </a>
                            <span className="text-neutral-800">•</span>
                            <a href="https://stellar.expert/explorer/testnet" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                                explorer
                            </a>
                        </div>
                        <span>lumina wallet © 2026</span>
                    </div>
                </footer>
            </div>
        </ErrorBoundary>
    )
}

export default App
