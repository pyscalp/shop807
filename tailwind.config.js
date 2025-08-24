/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B8860B', // DarkGoldenrod - Emas
          light: '#D2B48C',  // Tan - Pasir terang
          dark: '#8B4513',   // SaddleBrown - Coklat tanah
        },
        secondary: {
          DEFAULT: '#2F4F4F', // DarkSlateGray - Hijau gelap/abu-abu
          light: '#4F6F6F',
          dark: '#1F3F3F',
        },
        accent: '#F5DEB3', // Wheat - Krem
        background: '#FFF8DC', // Cornsilk - Hampir putih krem
        text: '#333333',
        'text-light': '#666666',
      },
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'typewriter': 'typewriter 4s steps(44) forwards',
        'blink-caret': 'blink-caret 0.75s step-end infinite',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'typewriter': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'blink-caret': {
          'from, to': { 'border-color': 'transparent' },
          '50%': { 'border-color': 'currentColor' },
        },
      },
    },
  },
  plugins: [],
}