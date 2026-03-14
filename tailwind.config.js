/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'background': '#000000',
        'surface': '#1c1442',
        'overlay': '#292d32',
        'primary': '#53545c',
        'secondary': '#a0a3bd',
        'tertiary': '#52545c',
        'accent': '#0dad81',
        'highlight': '#58a4ff',
        'text': { 'primary': '#ffffff', 'secondary': '#f9f9f9', 'muted': '#e8e9ff' },
      },
    },
  },
  plugins: [],
}
