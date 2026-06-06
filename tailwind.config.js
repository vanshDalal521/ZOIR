/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1EC',
        ivory: '#FAF7F4',
        obsidian: '#1C1C1C',
        taupe: '#B8A69A',
        blush: '#D4A5A5',
        rosebeige: '#E8DDD8',
        ghost: '#FDFDFD',
      },
      fontFamily: {
        serif: ['EB Garamond', 'Georgia', 'serif'],
        heading: ['EB Garamond', 'Georgia', 'serif'],
        accent: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['DM Mono', 'SF Mono', 'Monaco', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
