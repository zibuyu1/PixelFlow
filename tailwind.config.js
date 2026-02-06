/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gray-750': '#2A2A2A',
        'gray-850': '#1E1E1E',
        'gray-950': '#121212',
        'violet-500': '#8B5CF6',
        'cyan-500': '#06B6D4',
        'pink-500': '#EC4899',
      },
    },
  },
  plugins: [],
}
