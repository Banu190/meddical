/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        our_back: "./src/assets/picrures/doctor_frame.png"
      }
    },
  },
  plugins: [],
};