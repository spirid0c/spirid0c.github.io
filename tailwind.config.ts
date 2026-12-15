import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#EAEDF0',
        surface: '#F7F8FA',
        subtle: '#DFE4EA',
        ink: '#111419',
        muted: '#47505E',
        hairline: '#CFD5DD',
        cobalt: {
          50: '#EFF4FF',
          100: '#DBE7FE',
          600: '#1D4ED8',
          700: '#1E40AF',
          800: '#1E3A8A',
        },
        signal: {
          50: '#ECFDF5',
          700: '#047857',
        },
        momiji: {
          400: '#C94A46',
          500: '#B53835',
          600: '#9E2A2B',
          700: '#7D1E20',
        },
      },
      maxWidth: {
        editorial: '1180px',
      },
    },
  },
  plugins: [],
} satisfies Config;
