/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'll-bg': '#0a0a0f',
        'll-card': 'rgba(255,255,255,0.04)',
        'll-accent': '#6c5ce7',
        'll-teal': '#00cec9',
        'll-text': '#f0f0f5',
        'll-muted': '#8b8b9e',
        'll-success': '#00b894',
        'll-danger': '#ff6b6b',
        'll-border': 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
