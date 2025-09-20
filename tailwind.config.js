/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-bg': 'hsl(210, 40%, 96%)',
        'custom-accent': 'hsl(17, 98%, 54%)',
        'custom-primary': 'hsl(221, 83%, 51%)',
        'custom-surface': 'hsl(0, 0%, 100%)',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 30%, 5%, 0.1)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      }
    },
  },
  plugins: [],
}