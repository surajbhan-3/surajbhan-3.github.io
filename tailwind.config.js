/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8FAFC',
        surface: {
          primary: '#FFFFFF',
          secondary: '#F1F5F9',
          hover: '#E2E8F0',
        },
        text: {
          primary: '#0F172A',
          secondary: '#334155',
          muted: '#64748B',
        },
        accent: {
          cyan: '#0284C7',
          indigo: '#4F46E5',
          purple: '#7C3AED',
          emerald: '#059669',
          amber: '#D97706',
          rose: '#E11D48',
        },
        border: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        'saas': '16px',
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(2, 132, 199, 0.18)',
        'glow-indigo': '0 0 24px rgba(79, 70, 229, 0.18)',
        'glow-purple': '0 0 24px rgba(124, 58, 237, 0.18)',
        'saas': '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
