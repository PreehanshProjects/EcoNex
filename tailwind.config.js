/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core ECONEX palette
        sand: '#f6f4ee', // page background
        'sand-alt': '#f1efe7', // section tint
        ink: '#1c2b33', // body text
        navy: '#13314e', // primary brand navy
        'navy-deep': '#0f2740', // footer
        teal: '#3a8c87', // brand teal accent
        'teal-light': '#7fc4bd', // teal on dark
        'teal-bright': '#48a39d',
        muted: '#4a5a62',
        'muted-2': '#6c7a80',
        // Sub-brand accents
        champs: '#2E75B6',
        golden: '#C9A227',
        'golden-deep': '#b8941f',
        bloom: '#E08FAE',
        'bloom-deep': '#d1729a',
        'bloom-sand': '#E3D4BF',
        ecoserve: '#4F9D45',
        smart: '#9B89C9',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['Spectral', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
