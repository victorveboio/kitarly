/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./js/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'kitarly-pink': '#E91E63',
        'kitarly-hot-pink': '#FF1493',
        'kitarly-orange': '#FF6B35',
        'kitarly-coral': '#FF7B54',
        'kitarly-purple': '#9C27B0',
        'kitarly-indigo': '#3F51B5',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Playfair Display', 'serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #E91E63 0%, #FF7B54 100%)',
        'card-gradient': 'linear-gradient(45deg, #E91E63, #FF1493)',
      }
    },
  },
  plugins: [],
}
