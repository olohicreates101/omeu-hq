/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        omeu: {
          canvas: '#fdfbf7',
          surface: '#f5f5f5',
          blush: '#efe8e9',
          primary: '#5c1d24',
          deep: '#41151a',
          muted: '#92686c',
          secondary: '#a39294',
          soft: '#b4979a',
          ink: '#6a6968',
          subtle: '#8b8a88',
          white: '#fffffe',
        },
      },
      fontFamily: {
        serifDisplay: ['"Playfair Display"', 'Georgia', 'serif'],
        serifWordmark: ['"Playfair"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
