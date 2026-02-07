/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#ffffff',
                secondary: '#888888',
                muted: '#555555',
                border: '#222222',
                'border-hover': '#333333',
                'bg-primary': '#000000',
                'bg-secondary': '#0a0a0a',
                'bg-tertiary': '#111111',
            },
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
}
