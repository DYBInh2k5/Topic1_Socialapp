/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'surface-primary': '#F5F5F5',
        'surface-secondary': '#EBEBEB',
        'surface-inverse': '#1A1A1A',
        'fg-primary': '#1A1A1A',
        'fg-secondary': '#666666',
        'fg-muted': '#D1D1D1',
        'fg-inverse': '#FFFFFF',
        'accent': '#8B5CF6',
      },
      borderRadius: {
        'lg': '8px',
        'xl': '12px',
        '2xl': '16px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
}
