import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D6A4F',
          50: '#E8F5EE',
          100: '#C5E6D4',
          200: '#9DD4B6',
          300: '#74C298',
          400: '#4DAF7B',
          500: '#2D6A4F',
          600: '#245A42',
          700: '#1B4A35',
          800: '#123A28',
          900: '#092A1B',
        },
        secondary: {
          DEFAULT: '#F4845F',
          50: '#FEF0EB',
          100: '#FDD9CE',
          200: '#FBB8A5',
          300: '#F9977C',
          400: '#F4845F',
          500: '#E86B42',
          600: '#D15432',
          700: '#B14025',
          800: '#8E2F1A',
          900: '#6B2012',
        },
        accent: {
          DEFAULT: '#FFD166',
          50: '#FFF8E5',
          100: '#FFEFBF',
          200: '#FFE699',
          300: '#FFDB7A',
          400: '#FFD166',
          500: '#F0BF3F',
          600: '#D4A52A',
          700: '#B08B1C',
          800: '#8C7012',
          900: '#68550B',
        },
        cream: '#FEFAE0',
        dark: '#1B1B1B',
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
        display: ['Josefin Sans', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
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
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
