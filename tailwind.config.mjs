/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0a0c0e',
        'bg-elevated': '#111418',
        fg: '#e8eaed',
        muted: '#7a8490',
        accent: '#4fd2ff',
        'accent-dim': 'rgba(79,210,255,0.12)',
        'accent-glow': 'rgba(79,210,255,0.28)',
        line: 'rgba(225,232,238,0.10)',
        'line-strong': 'rgba(225,232,238,0.24)',
      },
      fontFamily: {
        display: ['Geist', 'system-ui', 'sans-serif'],
        body: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'giant': ['clamp(8rem, 18vw, 22rem)', { lineHeight: '0.82', letterSpacing: '-0.03em', fontWeight: '700' }],
      },
      animation: {
        'ribbon': 'ribbon 30s linear infinite',
        'ribbon-reverse': 'ribbon-reverse 30s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
      },
      keyframes: {
        ribbon: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ribbon-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};