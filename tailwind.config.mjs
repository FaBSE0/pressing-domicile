/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Tokens primitifs
        navy: {
          50:  '#E8EBF2',
          100: '#C5CCE0',
          200: '#9FACCC',
          300: '#788BBB',
          400: '#5A71AE',
          500: '#3D57A1',
          600: '#2D4190',
          700: '#1E2F6E',
          800: '#142050',
          900: '#0F1F3D', // principal
        },
        champagne: {
          50:  '#FDF8EE',
          100: '#F9EDD3',
          200: '#F3DBB0',
          300: '#ECC88D',
          400: '#DFB26C',
          500: '#C9A84C', // accent principal
          600: '#AD8D3A',
          700: '#8F722B',
          800: '#71581C',
          900: '#534010',
        },
        pearl: {
          50:  '#FAFAF9', // blanc cassé
          100: '#F5F3F0',
          200: '#F0EEE9', // gris perle
          300: '#E5E1DA',
          400: '#D4CFC6',
          500: '#B8B2A7',
          600: '#9C9589',
          700: '#7D7670',
          800: '#5E5852',
          900: '#3E3A35',
        },
        // Tokens sémantiques
        primary:    '#0F1F3D',
        secondary:  '#C9A84C',
        background: '#FAFAF9',
        surface:    '#F0EEE9',
        muted:      '#B8B2A7',
        'text-base': '#1A1A2E',
        'text-muted': '#7D7670',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem',    { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2',  letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem',{ lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'xl':  '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft':    '0 2px 15px -3px rgba(15,31,61,0.08), 0 4px 6px -4px rgba(15,31,61,0.04)',
        'medium':  '0 4px 25px -5px rgba(15,31,61,0.12), 0 8px 10px -6px rgba(15,31,61,0.06)',
        'strong':  '0 10px 40px -10px rgba(15,31,61,0.2), 0 4px 6px -4px rgba(15,31,61,0.08)',
        'premium': '0 20px 60px -15px rgba(15,31,61,0.25)',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
