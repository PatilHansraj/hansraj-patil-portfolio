/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff', // pure white
        surface: '#f8fafc', // slate-50
        surfaceHover: '#f1f5f9', // slate-100
        border: '#e2e8f0', // slate-200
        accent: {
          light: '#cbd5e1', // slate-300
          DEFAULT: '#64748b', // slate-500
          dark: '#0f172a', // slate-900 (main text)
          brand: '#2563eb', // subtle blue
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.06)',
        'soft-hover': '0 20px 50px -10px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
}
