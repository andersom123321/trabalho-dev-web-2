import type { Config } from 'tailwindcss'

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
          DEFAULT: '#0A2A4E', // Azul Profundo
          50: '#E6F0F8',
          100: '#CCE1F1',
          500: '#0A2A4E',
          600: '#08223D',
          700: '#061A2C',
        },
        secondary: {
          DEFAULT: '#D4AF37', // Dourado Suave
          50: '#FDF9E7',
          100: '#FBF3CF',
          500: '#D4AF37',
          600: '#C19D2F',
          700: '#A88B27',
        },
        background: '#F8F9FA',
        text: '#212529',
        gray: {
          50: '#F8F9FA',
          100: '#F1F3F5',
          200: '#E9ECEF',
          300: '#DEE2E6',
          400: '#CED4DA',
          500: '#ADB5BD',
          600: '#6C757D',
          700: '#495057',
          800: '#343A40',
          900: '#212529',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      fontSize: {
        'body': ['16px', '1.6'],
        'body-lg': ['18px', '1.7'],
      }
    },
  },
  plugins: [],
}
export default config
