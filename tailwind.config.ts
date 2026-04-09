import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#EDFAF2',
          100: '#D1F0DF',
          200: '#A3E1BF',
          300: '#74D2A0',
          400: '#46C380',
          500: '#2D8F5F',
          600: '#1E6B47',
          700: '#1B4332',
          800: '#122B21',
          900: '#091610',
        },
        amber: {
          50:  '#FFF8EE',
          100: '#FEEFD4',
          200: '#FDDFA9',
          300: '#FBCF7E',
          400: '#F9BF53',
          500: '#F4A261',
          600: '#E07C2A',
          700: '#A85C1E',
          800: '#703D14',
          900: '#381F0A',
        },
        charcoal: '#1C2B2D',
        offwhite: '#F8F7F4',
        mist:     '#EEF2EF',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans:  ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
