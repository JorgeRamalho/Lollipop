import { brand } from '@/styles/tokens';

export function Hero() {
  return (
    <header
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        background: 'linear-gradient(160deg, #0A0612 0%, #1a0a2e 40%, #0d1f2d 100%)',
      }}
    >
      <div>
        <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>{brand.emoji}</p>
        <h1
          className="gradient-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 800,
            marginBottom: '0.5rem',
          }}
        >
          {brand.name}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            color: 'var(--lollipop-pink)',
            marginBottom: '1rem',
          }}
        >
          {brand.slogan}
        </p>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 2rem' }}>
          {brand.description}. Versão React + TypeScript do ecossistema Lollipop.
        </p>
        <a
          href="../../html/index.html"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: 'var(--gradient-brand)',
            color: '#0A0612',
            borderRadius: 9999,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Ver Site Completo →
        </a>
      </div>
    </header>
  );
}
