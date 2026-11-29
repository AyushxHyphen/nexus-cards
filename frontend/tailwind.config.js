/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#05050a',
          900: '#0a0a12',
          800: '#0f0f1a',
          700: '#161625',
        },
        cyan: {
          glow: '#00f0ff',
        },
        violet: {
          glow: '#8b2fff',
        },
        tier: {
          bronze: '#c67c3e',
          silver: '#c7ccd6',
          neon: '#39ff8e',
          gold: '#ffcf4d',
          diamond: '#5fd8ff',
          titanium: '#e8e9ee',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body: ['"Rajdhani"', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0,240,255,0.35), 0 0 60px rgba(0,240,255,0.15)',
        'glow-violet': '0 0 20px rgba(139,47,255,0.35), 0 0 60px rgba(139,47,255,0.15)',
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        scan: 'scan 3s linear infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
