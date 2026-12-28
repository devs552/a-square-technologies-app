"use client"

export function Logo3D({ className = "" }: { className?: string }) {
  return (
    <div className={`ash-logo ${className}`} role="img" aria-label="A squared Hub logo">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ash-logo-gradient" x1="8" y1="8" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00f0ff" />
            <stop offset="0.48" stopColor="#8a2bff" />
            <stop offset="1" stopColor="#ff2bd6" />
          </linearGradient>
          <linearGradient id="ash-logo-glass" x1="16" y1="10" x2="48" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#172443" stopOpacity="0.96" />
            <stop offset="1" stopColor="#080b14" stopOpacity="0.98" />
          </linearGradient>
          <filter id="ash-logo-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="ash-logo__orbit">
          <circle cx="32" cy="32" r="27" />
          <circle cx="32" cy="5" r="2.2" />
          <circle cx="54" cy="44" r="1.7" />
        </g>

        <path
          className="ash-logo__frame"
          d="M32 4.5 53.8 17.2v25.6L32 55.5 10.2 42.8V17.2L32 4.5Z"
        />
        <path
          className="ash-logo__inner"
          d="M32 10.5 48.7 20.2v19.6L32 49.5 15.3 39.8V20.2L32 10.5Z"
        />

        <g className="ash-logo__mark" filter="url(#ash-logo-glow)">
          <path d="M18.5 39.5 27.7 18.8h4.1l9.2 20.7" />
          <path d="M22.6 31.8h14.3" />
          <path d="M43 20.2c0-2.7 1.9-4.4 4.2-4.4 2.4 0 4.1 1.6 4.1 3.9 0 1.8-1 3.1-2.5 4.6l-4.8 4.8h7.7" />
          <text x="32" y="51.8" textAnchor="middle">HUB</text>
        </g>

        <path className="ash-logo__sweep" d="M12 43 32 54 52 43" />
      </svg>
    </div>
  )
}
