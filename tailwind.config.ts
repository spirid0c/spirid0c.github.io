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
        paper: '#FAF9F6',
        surface: '#FFFFFF',
        subtle: '#F2F3F5',
        ink: '#111315',
        muted: '#4B5563',
        hairline: '#E2E5EA',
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
      },
      maxWidth: {
        editorial: '1180px',
      },
    },
  },
  plugins: [],
} satisfies Config;
