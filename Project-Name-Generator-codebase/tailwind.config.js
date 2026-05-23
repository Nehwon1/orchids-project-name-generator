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
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d8',
          300: '#f4a9b8',
          400: '#ec7490',
          500: '#e04a6e',
          600: '#cc2952',
          700: '#a61f40',
          800: '#8b1d3a',
          900: '#771c37',
          950: '#420a1a',
        },
        wine: {
          DEFAULT: '#722F37',
          light: '#8B3A43',
          dark: '#5A2129',
          deeper: '#3D1219',
        },
        dark: {
          DEFAULT: '#1a1a2e',
          card: '#16213e',
          nav: '#0f0f23',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'luxury': '0 25px 50px -12px rgba(114, 47, 55, 0.25)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.15)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(10,10,20,0.85) 0%, rgba(114,47,55,0.6) 100%)',
        'card-gradient': 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
