/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        griya: {
          bg: '#FAFAF9',       // Warm Off-White (stone-50)
          surface: '#F5F5F4',  // Warm Surface (stone-100)
          ink: '#1C1917',      // Charcoal (stone-900)
          muted: '#57534E',    // Warm Stone Muted (stone-600)
          border: '#E7E5E4',   // Stone Border (stone-200)
          emerald: '#14532D',  // Deep Forest / Emerald primary (emerald-900)
          accent: '#047857',   // Emerald hover / secondary (emerald-700)
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
