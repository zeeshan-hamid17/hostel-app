import colors from 'tailwindcss/colors'
import lineClamp from '@tailwindcss/line-clamp'

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.blue,
        secondary: colors.teal,
        accent: colors.orange,
      },
    },
  },
  corePlugins: {
    container: false,
  },
  plugins: [lineClamp],
}


