import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#14213D',
        cream: '#F8F4E3',
        gold: '#FCA311',
        redAccent: '#D62828',
        teal: '#2A9D8F',
        navyLight: '#1F3057',
        creamDark: '#EDE6CC'
      },
      fontFamily: {
        display: ['"Bangers"', '"Archivo Black"', 'cursive'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hand: ['"Kalam"', 'cursive']
      },
      backgroundImage: {
        paper: "radial-gradient(circle at 1px 1px, rgba(20,33,61,0.08) 1px, transparent 0)",
        corkboard: "linear-gradient(rgba(20,33,61,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(20,33,61,0.04) 1px, transparent 1px)"
      },
      boxShadow: {
        comic: '4px 4px 0px 0px rgba(20,33,61,1)',
        comicSm: '2px 2px 0px 0px rgba(20,33,61,1)',
        comicGold: '4px 4px 0px 0px #FCA311',
        card: '0 8px 24px rgba(20,33,61,0.12)'
      },
      keyframes: {
        wobble: { '0%,100%': { transform: 'rotate(-1deg)' }, '50%': { transform: 'rotate(1deg)' } },
        popIn: { '0%': { transform: 'scale(0.85)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        floatSlow: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } }
      },
      animation: {
        wobble: 'wobble 3s ease-in-out infinite',
        popIn: 'popIn 0.35s ease-out',
        floatSlow: 'floatSlow 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
} satisfies Config
