/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#0A0D12',
        canvas: '#0E1116',
        surface: '#151A22',
        elevated: '#1D2430',
        line: 'rgba(241, 243, 245, 0.08)',
        'line-strong': 'rgba(241, 243, 245, 0.16)',
        primary: '#F1F3F5',
        secondary: '#A6B0BE',
        muted: '#7B8698',
        accent: '#E8A838',
        'accent-hover': '#F2B84B',
        'accent-soft': 'rgba(232, 168, 56, 0.12)',
        cool: '#38B2AC',
        'cool-soft': 'rgba(56, 178, 172, 0.12)',
        positive: '#4CC38A',
        negative: '#E55353',
        ink: '#0E1116',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
