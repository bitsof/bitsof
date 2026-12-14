/** @type {import('tailwindcss').Config} */
// Design tokens: SPEC 1.5. Values are CSS variables in src/styles/global.css.
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        sunk: 'rgb(var(--sunk) / <alpha-value>)',
        ink: { DEFAULT: 'rgb(var(--ink) / <alpha-value>)', body: 'rgb(var(--ink-body) / <alpha-value>)', muted: 'rgb(var(--ink-muted) / <alpha-value>)' },
        line: { DEFAULT: 'rgb(var(--line) / <alpha-value>)', strong: 'rgb(var(--line-strong) / <alpha-value>)' },
        cobalt: { DEFAULT: 'rgb(var(--cobalt) / <alpha-value>)', hover: 'rgb(var(--cobalt-hover) / <alpha-value>)', tint: 'rgb(var(--cobalt-tint) / <alpha-value>)' },
        // accent = the site's cobalt (aliases for the work-order pill)
        accent: { 50: 'rgb(var(--cobalt-tint) / <alpha-value>)', 700: 'rgb(var(--cobalt-hover) / <alpha-value>)' },
        marker: 'rgb(var(--marker) / <alpha-value>)',
        ok: { DEFAULT: 'rgb(var(--ok) / <alpha-value>)', tint: 'rgb(var(--ok-tint) / <alpha-value>)' },
        night: {
          DEFAULT: 'rgb(var(--night) / <alpha-value>)',
          raised: 'rgb(var(--night-raised) / <alpha-value>)',
          line: 'rgb(var(--night-line) / <alpha-value>)',
          lineStrong: 'rgb(var(--night-line-strong) / <alpha-value>)',
          text: 'rgb(var(--night-text) / <alpha-value>)',
          body: 'rgb(var(--night-body) / <alpha-value>)',
          muted: 'rgb(var(--night-muted) / <alpha-value>)',
        },
        periwinkle: 'rgb(var(--periwinkle) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Geist Variable"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Geist Variable"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', '"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 1.6rem + 4.6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.04em', fontWeight: '700' }],
        h1: ['clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.04em', fontWeight: '700' }],
        h2: ['clamp(1.875rem, 1.4rem + 1.9vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '650' }],
        h3: ['1.3125rem', { lineHeight: '1.3', letterSpacing: '-0.03em', fontWeight: '650' }],
        lead: ['1.25rem', { lineHeight: '1.55', letterSpacing: '-0.005em' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        small: ['0.9375rem', { lineHeight: '1.55' }],
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.12em', fontWeight: '500' }],
      },
      maxWidth: { page: '76rem', prose: '40rem' },
      borderRadius: { card: '1.25rem', panel: '2rem' },
      boxShadow: {
        e1: '0 1px 2px rgba(12,17,29,.06), 0 0 0 1px rgba(12,17,29,.04)',
        e2: '0 1px 2px rgba(12,17,29,.06), 0 8px 24px -8px rgba(12,17,29,.12)',
        e3: '0 2px 4px rgba(12,17,29,.06), 0 24px 56px -16px rgba(12,17,29,.22)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
