/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        'tablet': '768px',
        'laptop': '1024px',
        'desktop': '1280px',
      },
      backgroundImage: {
        'mobile-ceniv': "url('/assets/image/ceniv-banner-mobile.webp')",
        'tablet-ceniv': "url('/assets/image/ceniv-banner-mobile.webp')", // Même image pour tablette
        'desktop-ceniv': "url('/assets/image/ceniv-banner-desktop.webp')",
      },
      colors: {
        ceniv: {
          DEFAULT: '#0B3D91',
          orange: '#FF6B35',
          yellow: '#FFD166'
        }
      },
      fontFamily: {
        'merriweather': ['Merriweather', 'serif'],
        section8: ['Libre Baskerville', 'serif'],
      }
    }
  },
  plugins: [],
}
