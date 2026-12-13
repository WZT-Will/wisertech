/* Configuração do Tailwind (CDN). Precisa ser carregado logo após o script do CDN. */
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                wiser: {
                    50: '#f0fdfa',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    900: '#134e4a',
                    accent: '#06b6d4',
                    blue: '#3b82f6'
                },
                yser: {
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    bg: '#042f2e'
                },
                dark: {
                    bg: '#080c14',
                    card: 'rgba(15, 23, 42, 0.75)',
                    border: 'rgba(255, 255, 255, 0.08)'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif']
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 3s ease-in-out infinite'
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                pulseGlow: {
                    '0%, 100%': { opacity: 0.4 },
                    '50%': { opacity: 0.8 }
                }
            }
        }
    }
};
