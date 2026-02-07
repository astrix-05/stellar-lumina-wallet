/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                stellar: {
                    50: '#f0f7ff',
                    100: '#e0efff',
                    200: '#b9dfff',
                    300: '#7cc4ff',
                    400: '#36a5ff',
                    500: '#0c87f2',
                    600: '#006bcf',
                    700: '#0054a7',
                    800: '#04478a',
                    900: '#0a3c72',
                    950: '#07264b',
                },
                cosmic: {
                    50: '#f5f3ff',
                    100: '#ede8ff',
                    200: '#dcd5ff',
                    300: '#c3b3ff',
                    400: '#a588ff',
                    500: '#8855ff',
                    600: '#7a33f7',
                    700: '#6b21e3',
                    800: '#591bbf',
                    900: '#4a189c',
                    950: '#2d0d6a',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 20px rgba(136, 85, 255, 0.3)' },
                    '100%': { boxShadow: '0 0 40px rgba(136, 85, 255, 0.6)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
