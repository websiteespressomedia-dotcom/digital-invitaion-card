import './RoyalOrnaments.css'

/**
 * Architectural Mughal/palace corner molding bracket with diamond finial.
 * Replaces botanical flower sprays to match the WeddingStage arch aesthetic.
 */
function CornerBracket({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {/* Outer & inner stepped palace molding corner */}
      <path d="M6 94V24C6 14 14 6 24 6H94" strokeWidth="1.05" strokeOpacity="0.72" />
      <path d="M14 78V26C14 19 19 14 26 14H78" strokeWidth="0.7" strokeOpacity="0.45" />

      {/* Subtle cusped corner arch */}
      <path
        d="M6 46C20 46 30 38 34 26C38 14 46 6 46 6"
        strokeWidth="0.85"
        strokeOpacity="0.58"
      />

      {/* Corner lotus-diamond medallion */}
      <path
        d="M21 21L29 24L24 29L21 21Z"
        fill="currentColor"
        fillOpacity="0.24"
        strokeWidth="0.85"
      />
      <circle cx="17" cy="17" r="2" fill="currentColor" fillOpacity="0.65" />

      {/* End-cap diamond tips */}
      <path d="M94 6L100 3.5L106 6L100 8.5Z" fill="currentColor" fillOpacity="0.5" strokeWidth="0.6" />
      <path d="M6 94L3.5 100L6 106L8.5 100Z" fill="currentColor" fillOpacity="0.5" strokeWidth="0.6" />
    </svg>
  )
}

export function RoyalCornerBrackets({ corners = ['tl', 'tr', 'bl', 'br'] }) {
  return (
    <>
      {corners.map((corner) => (
        <CornerBracket key={corner} className={`royal-corner-bracket royal-corner-bracket--${corner}`} />
      ))}
    </>
  )
}

/**
 * Symmetrical Mughal kalash-arch & filigree crown crest for section headers.
 */
export function PalaceCrest({ className = '' }) {
  return (
    <svg
      className={`royal-crest ${className}`}
      viewBox="0 0 120 34"
      fill="none"
      aria-hidden="true"
    >
      <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
      <line x1="80" y1="24" x2="112" y2="24" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />

      {/* Central palace arch finial */}
      <path
        d="M60 5C63.5 11 66.5 14 70 18C66.5 22 63.5 25 60 30C56.5 25 53.5 22 50 18C53.5 14 56.5 11 60 5Z"
        stroke="currentColor"
        strokeWidth="1.05"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <circle cx="60" cy="18" r="2.2" fill="currentColor" />
      <circle cx="60" cy="2.5" r="1.3" fill="currentColor" />

      {/* Symmetrical filigree scrolls */}
      <path
        d="M50 20C44 14 37 14 34 18C32 21 35 24 39 22"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M70 20C76 14 83 14 86 18C88 21 85 24 81 22"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="43" cy="24" r="1.4" fill="currentColor" fillOpacity="0.65" />
      <circle cx="77" cy="24" r="1.4" fill="currentColor" fillOpacity="0.65" />
    </svg>
  )
}

/**
 * Symmetrical antique-gold filigree divider matching WeddingStage's motif.
 */
export function RoyalFiligreeDivider({ className = '' }) {
  return (
    <svg
      className={`royal-filigree-divider ${className}`}
      viewBox="0 0 240 28"
      fill="none"
      aria-hidden="true"
    >
      <line x1="8" y1="14" x2="84" y2="14" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.6" />
      <line x1="156" y1="14" x2="232" y2="14" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.6" />

      <path
        d="M120 4C123 8.5 126 11 130 14C126 17 123 19.5 120 24C117 19.5 114 17 110 14C114 11 117 8.5 120 4Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="120" cy="14" r="2" fill="currentColor" />

      <path
        d="M110 14C104 8 96 7 92 11C90 13.5 92 16.5 96 15"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M110 14C104 20 96 21 92 17C90 14.5 92 12 96 13.5"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      <path
        d="M130 14C136 8 144 7 148 11C150 13.5 148 16.5 144 15"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M130 14C136 20 144 21 148 17C150 14.5 148 12 144 13.5"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  )
}
