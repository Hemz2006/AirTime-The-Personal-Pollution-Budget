/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Custom AQI colors (used in utils/constants.ts)
        'aqi-good': '#10b981',      // Green for AQI <50
        'aqi-moderate': '#f59e0b',  // Yellow for 51-100
        'aqi-unhealthy': '#ef4444', // Red for 101-150
        'aqi-very-unhealthy': '#dc2626', // Dark red for >150
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // For better form styling (optional: npm i @tailwindcss/forms)
    require('@tailwindcss/typography'), // For prose (optional: npm i @tailwindcss/typography)
  ],
}
