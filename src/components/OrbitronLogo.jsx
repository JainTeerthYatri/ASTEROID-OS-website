export function OrbitronLogo({ size = 34, showWordmark = true, showTagline = false }) {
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
          <linearGradient id="orbRingGrad" x1="6" y1="48" x2="58" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333FF" />
            <stop offset="55%" stopColor="#E8EDFF" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
          <linearGradient id="orbSphereGrad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8EDFF" />
            <stop offset="50%" stopColor="#9333FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00C8FF" />
          </linearGradient>
        </defs>

        {/* Back arc of the tilted orbital ring */}
        <path
          d="M11 40.5C6.5 34.5 14 23 27.5 16.5C41 10 54.5 10.5 58 17.5"
          stroke="url(#orbRingGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Core circular planet ring */}
        <circle
          cx="32"
          cy="32"
          r="15.5"
          stroke="url(#orbSphereGrad)"
          strokeWidth="5.2"
        />

        {/* Front arc of the tilted orbital ring */}
        <path
          d="M58 17.5C61.5 24.5 51.5 36.5 37.5 43.5C23.5 50.5 9.5 49.5 6.5 42.5C5.6 40.4 6.2 37.8 8 35"
          stroke="url(#orbRingGrad)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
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
            ORBITRON <span style={{ color: 'var(--accent-cyan)' }}>OS</span>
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
