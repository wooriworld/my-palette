/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF8F5',
        paper: '#FFFFFF',
        stonewell: '#F3EFE8',
        ink: '#1E1C1A',
        graphite: '#4F4D4A',
        secondary: '#6E685F',
        muted: '#968F84',
        hairline: '#E6E0D6',
        terracotta: {
          DEFAULT: '#C85A32',
          hover: '#B14B26',
          soft: '#FBECE6',
          border: '#E9C5B6',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Noto Sans KR"', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(30, 28, 26, 0.04), 0 6px 18px -6px rgba(30, 28, 26, 0.05)',
        cardHover: '0 4px 12px rgba(30, 28, 26, 0.06), 0 14px 28px -10px rgba(200, 90, 50, 0.14)',
        sheet: '0 24px 60px -15px rgba(30, 28, 26, 0.22)',
      },
    },
  },
  plugins: [],
};
