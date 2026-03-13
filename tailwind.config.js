/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode manually via a class
  theme: {
    extend: {
      colors: {
        primary: "#0F172A", // slate-900
        accent: "#F59E0B",  // amber-500
        background: "#F8FAFC", // slate-50
        
        // Dark mode color overrides or additions can be placed here if needed
        darkBase: "#020617", // slate-950
        darkSurface: "#0F172A", // slate-900
      },
      fontFamily: {
        sansw: ['Inter', 'sans-serif'],
        serifw: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
