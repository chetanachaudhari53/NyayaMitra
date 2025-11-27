export default {
  theme: {
    extend: {
      colors: {
        primary: {
          gold: '#f59e0b',
          'gold-light': '#fbbf24',
          'gold-dark': '#d97706',
        },
        accent: {
          blue: '#3b82f6',
          green: '#10b981',
          warm: '#f59e0b',
        },
        neutral: {
          'dark-bg': '#0f172a',
          'card-bg': '#1e293b',
          'light-text': '#f8fafc',
          'soft-gray': '#475569',
          'medium-gray': '#64748b',
          'border': '#334155',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
      },
      spacing: {
        xs: '0.5rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
        '2xl': '3rem',
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
        md: '0 4px 12px rgba(0, 0, 0, 0.15)',
        lg: '0 8px 16px rgba(0, 0, 0, 0.2)',
        glow: '0 2px 8px rgba(200, 150, 93, 0.15)',
        'glow-lg': '0 4px 12px rgba(200, 150, 93, 0.25)',
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out',
        slideInRight: 'slideInRight 0.6s ease-out',
        pulseGlow: 'pulseGlow 2s ease-in-out infinite',
        scaleIn: 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 2px 8px rgba(200, 150, 93, 0.15)' },
          '50%': { boxShadow: '0 4px 12px rgba(200, 150, 93, 0.25)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.98)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      gradients: {
        indian: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        saffron: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      },
    },
  },
  plugins: [],
};
