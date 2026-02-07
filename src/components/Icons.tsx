interface WalletIconProps {
    className?: string
}

export function WalletIcon({ className = 'w-6 h-6' }: WalletIconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M21 12V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18 12H21V16H18C16.8954 16 16 15.1046 16 14C16 12.8954 16.8954 12 18 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="18" cy="14" r="1" fill="currentColor" />
        </svg>
    )
}

export function StellarLogo({ className = 'w-12 h-12' }: WalletIconProps) {
    return (
        <svg
            className={className}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="stellarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8855ff" />
                    <stop offset="50%" stopColor="#0c87f2" />
                    <stop offset="100%" stopColor="#7a33f7" />
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" stroke="url(#stellarGradient)" strokeWidth="3" fill="none" />
            <circle cx="50" cy="50" r="8" fill="url(#stellarGradient)" />
            <circle cx="50" cy="20" r="5" fill="url(#stellarGradient)" opacity="0.8" />
            <circle cx="75" cy="35" r="4" fill="url(#stellarGradient)" opacity="0.6" />
            <circle cx="75" cy="65" r="4" fill="url(#stellarGradient)" opacity="0.6" />
            <circle cx="50" cy="80" r="5" fill="url(#stellarGradient)" opacity="0.8" />
            <circle cx="25" cy="65" r="4" fill="url(#stellarGradient)" opacity="0.6" />
            <circle cx="25" cy="35" r="4" fill="url(#stellarGradient)" opacity="0.6" />
            <line x1="50" y1="42" x2="50" y2="25" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
            <line x1="56" y1="46" x2="71" y2="37" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
            <line x1="56" y1="54" x2="71" y2="63" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
            <line x1="50" y1="58" x2="50" y2="75" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
            <line x1="44" y1="54" x2="29" y2="63" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
            <line x1="44" y1="46" x2="29" y2="37" stroke="url(#stellarGradient)" strokeWidth="1.5" opacity="0.4" />
        </svg>
    )
}

export function CheckIcon({ className = 'w-5 h-5' }: WalletIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M20 6L9 17L4 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function DisconnectIcon({ className = 'w-5 h-5' }: WalletIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M16 17L21 12L16 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M21 12H9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}
