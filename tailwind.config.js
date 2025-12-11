module.exports = {
  darkMode: 'class', // ou 'media'
  mode: 'jit', // Active le mode Just-In-Time pour de meilleures performances
  content: [
    "./*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      animation: {
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}