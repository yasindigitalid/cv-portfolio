// Nilai warna disimpan sebagai CSS variable di src/index.css,
// sehingga mode terang/gelap dan warna aksen diatur dari satu tempat.
const withOpacity = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: withOpacity('--color-base'),
        surface: withOpacity('--color-surface'),
        ink: withOpacity('--color-ink'),
        muted: withOpacity('--color-muted'),
        line: withOpacity('--color-line'),
        brand: {
          DEFAULT: withOpacity('--color-brand'),
          bright: withOpacity('--color-brand-bright'),
        },
        accent: withOpacity('--color-accent'),
      },
      fontFamily: {
        heading: ['"Red Hat Display"', 'system-ui', 'sans-serif'],
        body: ['"Red Hat Text"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
