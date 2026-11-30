/** @type {import('tailwindcss').Config} */
export default {
  // Tailwind scans only these files to purge unused classes in production
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      // Map CSS custom properties from main.css so Tailwind can use them
      colors: {
        parchment: 'var(--color-parchment)',
        'old-paper': 'var(--color-old-paper)',
        ink: 'var(--color-ink)',
        navy: 'var(--color-navy)',
        brick: 'var(--color-brick)',
        coffee: 'var(--color-coffee)'
      },
      fontFamily: {
        script: ['"Playfair Display"', 'Georgia', 'serif'],
        title: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Noto Sans Mono"', 'monospace'],
        mono: ['"Noto Sans Mono"', 'monospace']
      }
    }
  },
  plugins: []
}
