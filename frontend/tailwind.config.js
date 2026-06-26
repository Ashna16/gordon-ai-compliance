/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#C9A84C', light: '#E8C97A', dark: '#A07A28' },
        surface: { DEFAULT: '#111111', elevated: '#1A1A1A', card: '#161616', border: '#2A2A2A' },
        critical: '#DC2626',
        warn: '#D97706',
        safe: '#16A34A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'pulse-fast': 'pulse 1.2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.35s ease-out',
        'spin-lottery': 'spinLottery 3s cubic-bezier(0.17, 0.67, 0.12, 1) forwards',
        'count-up': 'countUp 1s ease-out',
        'ring-fill': 'ringFill 1.2s ease-out forwards',
        blink: 'blink 1.5s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'marquee-reverse': { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        spinLottery: { '0%': { transform: 'translateY(0)' }, '100%': { transform: 'translateY(var(--lottery-offset))' } },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.2' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      boxShadow: {
        gold: '0 0 24px rgba(201, 168, 76, 0.18)',
        'gold-sm': '0 0 8px rgba(201, 168, 76, 0.25)',
        critical: '0 0 20px rgba(220, 38, 38, 0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};
