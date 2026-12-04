interface PropProps {
  className?: string
}

export function MatchaCup({ className = '' }: PropProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 27"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M5 7h10l-1 16H6z" fill="#f6f0e6" stroke="#3f6b50" strokeWidth="1" />
      <rect x="6" y="10" width="8" height="10" fill="#9cc9a6" />
      <rect x="7" y="12" width="6" height="1" fill="#c4e2c9" />
      <path d="M14 11h3v6h-3" fill="none" stroke="#3f6b50" strokeWidth="1.5" />
      <path d="M11 1l2 7" stroke="#8b6d55" strokeWidth="1.5" />
      <path d="M11 5l-1 3" stroke="#8b6d55" strokeWidth="1" opacity="0.55" />
    </svg>
  )
}

export function PixelLaptop({ className = '' }: PropProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 24"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="5" y="2" width="22" height="16" fill="#263b30" />
      <rect x="7" y="4" width="18" height="12" fill="#f6f0e6" />
      <rect x="9" y="7" width="8" height="1" fill="#91bb9a" />
      <rect x="9" y="10" width="12" height="1" fill="#91bb9a" />
      <rect x="9" y="13" width="6" height="1" fill="#91bb9a" />
      <path d="M3 19h26l-3 3H6z" fill="#78967b" />
    </svg>
  )
}

export function PixelHeart({ className = '' }: PropProps) {
  return (
    <span className={className} aria-hidden="true">
      ♥
    </span>
  )
}

export function PixelThought({ className = '' }: PropProps) {
  return (
    <span className={className} aria-hidden="true">
      ?
    </span>
  )
}
