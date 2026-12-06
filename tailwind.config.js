/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        atlas: {
          ivory: '#F7F5EE',
          paper: '#FFFFFF',
          sand: '#EDE9DC',
          border: '#E2DFD3',
          teal: '#0E7490',
          aqua: '#14B8A6',
          forest: '#2F6F4E',
          moss: '#4D8B68',
          amber: '#B45309',
          ink: '#1E293B',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        tactile: '0 4px 0 0 rgba(15, 23, 42, 0.14)',
        'tactile-teal': '0 4px 0 0 #095266',
        'tactile-forest': '0 4px 0 0 #1F4E36',
        'card-soft': '0 2px 10px -2px rgba(30, 41, 59, 0.06)',
      },
    },
  },
  plugins: [],
};
