/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        civic: {
          teal: '#0B3B36',
          tealLight: '#144D46',
          amber: '#E8A33D',
          clay: '#C1502E',
          cream: '#F7F5F0',
          ink: '#1A1A18',
          line: '#DEDACE',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
