/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        gold: 'var(--color-secondary)',
        'gold-deep': 'var(--color-secondary-deep)',
        'gold-soft': 'var(--color-secondary-soft)',
        ivory: 'var(--color-background)',
        surface: 'var(--color-surface)',
        'surface-dark': 'var(--color-surface-dark)',
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
      },
      maxWidth: {
        site: 'var(--container-width)',
        prose: 'var(--container-narrow)',
      },
    },
  },
  plugins: [],
};
