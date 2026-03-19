/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Redefining standard slate to pure cinematic greys and black
        slate: {
          900: '#0a0a0a',
          800: '#121212',
          700: '#1a1a1a',
          600: '#2a2a2a',
          500: '#404040',
          400: '#737373',
          300: '#a3a3a3',
          200: '#d4d4d4',
          100: '#f5f5f5',
          50:  '#fafafa',
        },
        gold: {
          400: '#e0c05a',
          500: '#d4af37',
          600: '#b5952f',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #e0c05a, #d4af37, #b5952f)',
      }
    },
  },
  plugins: [],
}
