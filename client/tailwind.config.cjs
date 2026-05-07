module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: '#00e6ff',
        glow: '#7c4dff',
        cyber: {
          50: '#e6fbff',
          100: '#ccf7ff',
          200: '#99efff',
          500: '#00e6ff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
        mono: ['Space Grotesk', 'ui-monospace', 'SFMono-Regular']
      }
    }
  },
  plugins: []
}
