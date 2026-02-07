<div align="center">

# 🌟 Stellar Lumina Wallet

### A Modern Stellar Blockchain Wallet dApp

[![Stellar](https://img.shields.io/badge/Stellar-Testnet-7C3AED?style=for-the-badge&logo=stellar&logoColor=white)](https://stellar.org)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**A beautifully designed, production-ready wallet application for interacting with the Stellar blockchain.**

[🚀 Live Demo](#) • [📖 Documentation](#installation) • [🐛 Report Bug](https://github.com/yourusername/stellar-lumina-wallet/issues) • [✨ Request Feature](https://github.com/yourusername/stellar-lumina-wallet/issues)

---

![Stellar Lumina Wallet Banner](docs/screenshots/banner.png)

</div>

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running Locally](#-running-locally)
- [Getting Testnet XLM](#-getting-testnet-xlm)
- [Screenshots](#-screenshots)
- [Deployment](#-deployment)
- [Level 1 Requirements Checklist](#-level-1-white-belt-requirements-checklist)
- [Project Structure](#-project-structure)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About The Project

**Stellar Lumina Wallet** is a modern, feature-rich decentralized application (dApp) built for interacting with the Stellar blockchain network. This wallet provides users with a seamless experience for managing their Stellar Lumens (XLM) on the Testnet.

The application features a stunning cosmic-themed dark UI with animated backgrounds, glassmorphism effects, and smooth transitions. It integrates with the **Freighter** browser extension for secure wallet management, ensuring that private keys never leave the user's device.

### Why Lumina Wallet?

- 🔒 **Secure** - Private keys never leave your Freighter wallet
- ⚡ **Fast** - Built with Vite for instant development and optimized production builds
- 🎨 **Beautiful** - Modern dark theme with cosmic animations and glassmorphism
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🛡️ **Robust** - Comprehensive error handling with recovery options

---

## ✨ Features

### Core Wallet Features
| Feature | Description |
|---------|-------------|
| 🔐 **Wallet Connection** | Seamless integration with Freighter browser extension |
| 💰 **Balance Display** | Real-time XLM balance with auto-refresh every 10 seconds |
| 💸 **Send Transactions** | Send XLM to any Stellar address with memo support |
| ✅ **Transaction Confirmation** | View transaction hash and link to Stellar Expert |
| 🔄 **Manual Refresh** | Instantly refresh your balance anytime |

### User Experience
| Feature | Description |
|---------|-------------|
| 🌙 **Dark Cosmic Theme** | Beautiful animated star field background |
| ✨ **Glassmorphism UI** | Modern frosted glass effects throughout |
| 📱 **Responsive Design** | Optimized for all screen sizes |
| 💀 **Loading Skeletons** | Smooth loading states for better UX |
| 🔔 **Toast Notifications** | Instant feedback for all actions |
| ℹ️ **Helpful Tooltips** | Educational tooltips for beginners |
| ⌨️ **Keyboard Shortcuts** | Quick actions with keyboard support |

### Technical Features
| Feature | Description |
|---------|-------------|
| 🛡️ **Error Boundary** | Graceful error handling with recovery |
| 📝 **Form Validation** | Real-time validation for all inputs |
| 🔗 **Deep Linking** | Links to Stellar Expert for all transactions |
| 💾 **State Persistence** | Wallet connection state persists properly |

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://react.dev/) | 18.3 | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | 5.6 | Type Safety |
| [Vite](https://vitejs.dev/) | 6.0 | Build Tool & Dev Server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Styling Framework |
| [Stellar SDK](https://stellar.github.io/js-stellar-sdk/) | 12.3 | Blockchain Interactions |
| [Freighter API](https://docs.freighter.app/) | 2.0 | Wallet Integration |
| [React Hot Toast](https://react-hot-toast.com/) | 2.4 | Notifications |
| [PostCSS](https://postcss.org/) | 8.4 | CSS Processing |
| [ESLint](https://eslint.org/) | 9.17 | Code Linting |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

### Required
| Requirement | Version | Download |
|-------------|---------|----------|
| **Node.js** | 18.0+ | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.0+ | Comes with Node.js |
| **Freighter Wallet** | Latest | [freighter.app](https://freighter.app/) |

### Browser Support
| Browser | Support |
|---------|---------|
| Chrome | ✅ Recommended |
| Firefox | ✅ Supported |
| Edge | ✅ Supported |
| Safari | ⚠️ Limited (No Freighter) |

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/stellar-lumina-wallet.git
cd stellar-lumina-wallet
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables (Optional)

```bash
cp .env.example .env
```

Edit `.env` if needed:
```env
VITE_STELLAR_NETWORK=testnet
VITE_HORIZON_URL=https://horizon-testnet.stellar.org
```

---

## 💻 Running Locally

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript type checking |
| `npm run clean` | Clean build artifacts |

---

## 💧 Getting Testnet XLM

Testnet XLM has no real value and is used for testing purposes only. Here's how to get some:

### Method 1: Using the App (Recommended)

1. Connect your Freighter wallet to the app
2. Click **"Fund with Friendbot"** in the Quick Actions section
3. Wait a few seconds for 10,000 XLM to appear

### Method 2: Direct Friendbot URL

Visit this URL, replacing `YOUR_PUBLIC_KEY` with your Stellar address:

```
https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY
```

### Method 3: Stellar Laboratory

1. Go to [laboratory.stellar.org](https://laboratory.stellar.org/#account-creator?network=test)
2. Enter your public key
3. Click "Get test network lumens"

> **Note:** Each Friendbot request provides **10,000 testnet XLM**. You can request multiple times if needed.

---

## 📸 Screenshots

### 🏠 Landing Page
*Welcome screen shown to users before connecting their wallet*

![Landing Page](docs/screenshots/landing.png)

---

### 💰 Connected Wallet with Balance
*Dashboard view after wallet connection with balance display*

![Connected Wallet](docs/screenshots/dashboard.png)

---

### 💸 Send Transaction Form
*Form for sending XLM with address validation and memo support*

![Send Transaction](docs/screenshots/send.png)

---

### ✅ Successful Transaction
*Confirmation after successful transaction with Stellar Expert link*

![Transaction Success](docs/screenshots/success.png)

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/stellar-lumina-wallet)

**Manual Vercel Deployment:**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Actions (Automatic)

This project includes a GitHub Actions workflow for automatic deployment. Set up these secrets in your repository:

| Secret | Description |
|--------|-------------|
| `VERCEL_TOKEN` | Your Vercel API token |
| `VERCEL_ORG_ID` | Your Vercel organization ID |
| `VERCEL_PROJECT_ID` | Your Vercel project ID |

---

## ✅ Level 1 White Belt Requirements Checklist

### Core Requirements

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Connect Freighter wallet | ✅ Complete | `useFreighterWallet` hook |
| Display XLM balance | ✅ Complete | `BalanceCard` component |
| Send XLM transactions | ✅ Complete | `SendTransaction` component |
| Transaction confirmation | ✅ Complete | Toast + Stellar Expert link |
| Testnet integration | ✅ Complete | Horizon Testnet API |

### Technical Requirements

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| React + TypeScript | ✅ Complete | Vite + React 18 |
| Responsive design | ✅ Complete | Tailwind CSS |
| Error handling | ✅ Complete | ErrorBoundary + Toast |
| Input validation | ✅ Complete | Form validation |
| Loading states | ✅ Complete | Skeleton loaders |

### Bonus Features (Implemented)

| Feature | Status | Description |
|---------|--------|-------------|
| Dark theme | ✅ Complete | Cosmic dark theme |
| Animations | ✅ Complete | Star field, transitions |
| Tooltips | ✅ Complete | Educational content |
| Auto-refresh | ✅ Complete | 10-second balance refresh |
| Keyboard shortcuts | ✅ Complete | Enter to send |

---

## 📁 Project Structure

```
stellar-lumina-wallet/
├── 📁 .github/
│   └── 📁 workflows/
│       └── 📄 deploy.yml          # GitHub Actions CI/CD
├── 📁 docs/
│   └── 📁 screenshots/            # App screenshots
├── 📁 src/
│   ├── 📁 components/             # React components
│   │   ├── 📄 BalanceCard.tsx     # Balance display
│   │   ├── 📄 Button.tsx          # Reusable button
│   │   ├── 📄 ErrorBoundary.tsx   # Error handling
│   │   ├── 📄 Icons.tsx           # SVG icons
│   │   ├── 📄 SendTransaction.tsx # Transaction form
│   │   ├── 📄 Skeleton.tsx        # Loading skeletons
│   │   ├── 📄 StarField.tsx       # Animated background
│   │   ├── 📄 Tooltip.tsx         # Info tooltips
│   │   ├── 📄 WalletConnect.tsx   # Wallet connection
│   │   └── 📄 index.ts            # Barrel exports
│   ├── 📁 hooks/                  # Custom React hooks
│   │   ├── 📄 useFreighterWallet.ts  # Wallet management
│   │   ├── 📄 useBalanceFetcher.ts   # Balance fetching
│   │   ├── 📄 useWallet.ts           # Combined hook
│   │   └── 📄 index.ts               # Barrel exports
│   ├── 📁 utils/                  # Utility functions
│   │   ├── 📄 constants.ts        # App configuration
│   │   ├── 📄 notifications.tsx   # Toast service
│   │   ├── 📄 stellar.ts          # Stellar utilities
│   │   ├── 📄 stellarService.ts   # Transaction service
│   │   └── 📄 index.ts            # Barrel exports
│   ├── 📄 App.tsx                 # Main component
│   ├── 📄 main.tsx                # Entry point
│   └── 📄 index.css               # Global styles
├── 📄 .env.example                # Environment template
├── 📄 .gitignore                  # Git ignore rules
├── 📄 index.html                  # HTML template
├── 📄 LICENSE                     # MIT License
├── 📄 package.json                # Dependencies
├── 📄 postcss.config.js           # PostCSS config
├── 📄 README.md                   # This file
├── 📄 tailwind.config.js          # Tailwind config
├── 📄 tsconfig.json               # TypeScript config
├── 📄 vercel.json                 # Vercel config
└── 📄 vite.config.ts              # Vite config
```

---

## 🚀 Future Improvements

### Phase 2: Enhanced Features
- [ ] 📊 Transaction history display
- [ ] 🪙 Multiple asset support (USDC, etc.)
- [ ] 📋 Address book / saved contacts
- [ ] 📈 Price charts integration
- [ ] 🌓 Light/dark theme toggle

### Phase 3: Advanced Features
- [ ] 🔐 Hardware wallet support (Ledger)
- [ ] 💱 DEX integration (Stellar DEX)
- [ ] 🌐 Mainnet support toggle
- [ ] 📱 PWA / Mobile app
- [ ] 🔔 Push notifications

### Phase 4: DeFi Features
- [ ] 🏦 Liquidity pool interactions
- [ ] 📊 Portfolio analytics
- [ ] 🔄 Token swaps
- [ ] 📜 Smart contract interactions

---

## 🤝 Contributing

Contributions are what make the open source community amazing! Any contributions you make are **greatly appreciated**.

### How to Contribute

1. **Fork** the repository
2. **Create** your feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

### Development Guidelines

- Follow the existing code style
- Add TypeScript types for all new code
- Write meaningful commit messages
- Update documentation as needed
- Test your changes thoroughly

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 Stellar Lumina Wallet

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 📬 Contact

<div align="center">

### Project Maintainer

**Your Name**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername)
[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/yourusername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourusername)

**Project Link:** [https://github.com/yourusername/stellar-lumina-wallet](https://github.com/yourusername/stellar-lumina-wallet)

---

### 🙏 Acknowledgments

- [Stellar Development Foundation](https://stellar.org/) - For the amazing blockchain
- [Freighter Team](https://freighter.app/) - For the wallet extension
- [Tailwind CSS](https://tailwindcss.com/) - For the utility-first CSS
- [Vite](https://vitejs.dev/) - For the blazing fast build tool
- [React Team](https://react.dev/) - For the incredible UI library

---

<p align="center">
  Made with ❤️ for the Stellar community
  <br><br>
  <a href="#-stellar-lumina-wallet">⬆️ Back to Top</a>
</p>

</div>
