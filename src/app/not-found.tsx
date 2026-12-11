import React from 'react';
import { PillButton } from '@/components/ui/PillButton';

export default function NotFoundPage() {
  return (
    <section
      style={{
        minHeight: '72svh',
        padding: 'calc(var(--nav-h) + 5rem) var(--gutter-x) 5rem',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        background: 'var(--surface-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      <div style={{ maxWidth: '34rem' }}>
        <p
          style={{
            margin: 0,
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--ink-muted)',
          }}
        >
          404 · Table Not Found
        </p>
        <h1
          style={{
            margin: '0.5rem 0 0',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
            lineHeight: 0.98,
            letterSpacing: '-0.025em',
            textTransform: 'uppercase',
          }}
        >
          Wrong slice turn.
        </h1>
        <p
          style={{
            margin: '1rem auto 1.6rem',
            color: 'var(--ink-muted)',
            lineHeight: 1.6,
          }}
        >
          Head back to Pizzana Sector 7 or jump straight to our full Kharghar digital menu.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <PillButton href="/" variant="solid" showArrow>
            Back to home
          </PillButton>
          <PillButton href="/menu" variant="ghost">
            Explore menu
          </PillButton>
        </div>
      </div>
    </section>
  );
}
