export function AsteroidLogo({ size = 34, showWordmark = true, showTagline = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          filter: 'drop-shadow(0 0 12px rgba(147, 51, 255, 0.55))',
          flexShrink: 0,
        }}
      >
        <defs>
          <linearGradient id="astLogoGrad" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333FF" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
        </defs>
        <path
          d="M32 6L56 54H42.5L32 32.5L21.5 54H8L32 6Z"
          fill="url(#astLogoGrad)"
        />
        <path d="M23.5 42.5L39 36L32 24.5L23.5 42.5Z" fill="#070A18" />
        <path d="M20.5 45.5L42 38.5L38 46.5H20.5V45.5Z" fill="#E8EDFF" fillOpacity="0.92" />
      </svg>

      {showWordmark && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '1.08rem',
              letterSpacing: '0.16em',
              color: 'var(--text-stellar)',
            }}
          >
            ASTEROID <span style={{ color: 'var(--accent-cyan)' }}>OS</span>
          </span>
          {showTagline && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.18em',
                color: 'var(--text-muted)',
                marginTop: '3px',
              }}
            >
              PLAY · CREATE · CONQUER
            </span>
          )}
        </div>
      )}
    </div>
  );
}
