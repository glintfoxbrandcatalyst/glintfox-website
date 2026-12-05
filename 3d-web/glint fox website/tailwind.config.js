/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#050507',
        surface: '#0B0C12',
        gold: '#FFA41B',
        ember: '#FF6B1A',
        magenta: '#D9267A',
        cyanfox: '#00B4FF',
        cobalt: '#1D63ED',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'marquee-slow': 'marquee 34s linear infinite',
        'marquee-fast': 'marquee 26s linear infinite',
        'marquee-reverse': 'marqueeReverse 38s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
