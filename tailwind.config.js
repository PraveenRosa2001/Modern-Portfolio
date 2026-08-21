/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-elev': 'var(--bg-elev)',
        panel: 'var(--panel)',
        'panel-brd': 'var(--panel-brd)',
        line: 'var(--line)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        violet: 'var(--violet)',
        cyan: 'var(--cyan)',
        pink: 'var(--pink)',
        amber: 'var(--amber)',
        lime: 'var(--lime)',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        container: '1180px',
      },
      borderRadius: {
        card: '18px',
        btn: '12px',
        pill: '9999px',
      },
      boxShadow: {
        'glow-violet': 'var(--glow-violet)',
        'glow-cyan': 'var(--glow-cyan)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseGlow 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
