import './DesktopBackdrop.css'

/**
 * Intricate Mughal / Rajasthani-inspired corner floral & paisley vine motif.
 * Rendered symmetrically in all four far corners of the desktop stage.
 */
function RoyalCornerVine({ className = '' }) {
  return (
    <svg
      className={`royal-corner ${className}`}
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate corner L-frame accent with lotus finial */}
      <path
        d="M12 152V28C12 19 19 12 28 12H152"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M20 132V32C20 25 25 20 32 20H132"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.36"
      />

      {/* Corner lotus medallion */}
      <g transform="translate(26 26)">
        <path
          d="M0 0C10 2 18 10 20 20C10 18 2 10 0 0Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <path
          d="M6 6C18 4 28 9 33 17C24 21 13 18 6 6Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M6 6C4 18 9 28 17 33C21 24 18 13 6 6Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <circle cx="9" cy="9" r="2.2" fill="currentColor" fillOpacity="0.55" />
      </g>

      {/* Flowing horizontal vine along top edge */}
      <path
        d="M48 24C74 20 96 36 120 30C140 25 156 16 178 22"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M78 24C84 14 95 11 103 17C96 24 87 27 78 24Z"
        fill="currentColor"
        fillOpacity="0.11"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M114 31C122 39 134 40 142 33C133 27 123 26 114 31Z"
        fill="currentColor"
        fillOpacity="0.11"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M150 21C156 13 165 11 172 16C166 22 158 24 150 21Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle cx="184" cy="23" r="2" fill="currentColor" fillOpacity="0.45" />
      <circle cx="194" cy="23" r="1.2" fill="currentColor" fillOpacity="0.35" />

      {/* Flowing vertical vine along left edge */}
      <path
        d="M24 48C20 74 36 96 30 120C25 140 16 156 22 178"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M24 78C14 84 11 95 17 103C24 96 27 87 24 78Z"
        fill="currentColor"
        fillOpacity="0.11"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M31 114C39 122 40 134 33 142C27 133 26 123 31 114Z"
        fill="currentColor"
        fillOpacity="0.11"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M21 150C13 156 11 165 16 172C22 166 24 158 21 150Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle cx="23" cy="184" r="2" fill="currentColor" fillOpacity="0.45" />
      <circle cx="23" cy="194" r="1.2" fill="currentColor" fillOpacity="0.35" />

      {/* Diagonal royal paisley & bud */}
      <path
        d="M42 42C58 56 72 72 82 88"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 3"
        strokeOpacity="0.6"
      />
      <path
        d="M54 54C68 50 78 58 76 72C63 73 53 65 54 54Z"
        fill="currentColor"
        fillOpacity="0.09"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M84 90C91 84 100 87 99 96C91 98 83 96 84 90Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle cx="105" cy="102" r="1.6" fill="currentColor" fillOpacity="0.42" />
    </svg>
  )
}

/**
 * Symmetrical Mughal lotus & star-medallion motif for the wide desktop flanks.
 */
function RoyalMedallion({ className = '' }) {
  return (
    <svg
      className={`royal-medallion ${className}`}
      viewBox="0 0 180 320"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle vertical palace axis line */}
      <line x1="90" y1="8" x2="90" y2="112" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.4" />
      <line x1="90" y1="208" x2="90" y2="312" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.4" />

      {/* Upper & lower diamond finials */}
      <path d="M90 116L95 123L90 130L85 123Z" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.14" />
      <path d="M90 190L95 197L90 204L85 197Z" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.14" />

      {/* Outer scalloped mandala ring */}
      <circle cx="90" cy="160" r="36" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" strokeOpacity="0.55" />
      <circle cx="90" cy="160" r="26" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.7" />

      {/* 8-petal Mughal lotus */}
      <path
        d="M90 132C94 142 94 150 90 160C86 150 86 142 90 132Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M90 188C94 178 94 170 90 160C86 170 86 178 90 188Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M62 160C72 156 80 156 90 160C80 164 72 164 62 160Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M118 160C108 156 100 156 90 160C100 164 108 164 118 160Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M70 140C79 144 85 150 90 160C80 155 74 149 70 140Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <path
        d="M110 140C101 144 95 150 90 160C100 155 106 149 110 140Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <path
        d="M70 180C79 176 85 170 90 160C80 165 74 171 70 180Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <path
        d="M110 180C101 176 95 170 90 160C100 165 106 171 110 180Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle cx="90" cy="160" r="4" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}

/**
 * Subtle Mughal cusped palace arch halo behind the central phone frame.
 */
function PalaceArchHalo() {
  return (
    <svg
      className="royal-palace-halo"
      viewBox="0 0 760 900"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer scalloped Mughal cusped arch */}
      <path
        d="M110 860V365C110 320 132 288 158 268C162 232 186 202 220 188C234 152 266 124 308 114C332 82 358 64 380 48C402 64 428 82 452 114C494 124 526 152 540 188C574 202 598 232 602 268C628 288 650 320 650 365V860"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      {/* Inner smooth architectural arch */}
      <path
        d="M132 860V370C132 216 244 106 380 86C516 106 628 216 628 370V860"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 6"
        strokeOpacity="0.22"
      />
      {/* Crown lotus kalash finial at apex */}
      <path
        d="M380 22L386 35L380 46L374 35Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
      <circle cx="380" cy="14" r="2.4" fill="currentColor" fillOpacity="0.35" />
    </svg>
  )
}

function DesktopBackdrop() {
  return (
    <div className="desktop-backdrop" aria-hidden="true">
      <div className="ambient-glow" />

      {/* Outer stationery double gold border frame */}
      <div className="royal-frame" />

      {/* Subtle Mughal palace arch framing the central stage */}
      <PalaceArchHalo />

      {/* Symmetrical wide-desktop lotus medallions */}
      <RoyalMedallion className="royal-medallion--left" />
      <RoyalMedallion className="royal-medallion--right" />

      {/* Far-corner royal floral & vine motifs */}
      <RoyalCornerVine className="royal-corner--tl" />
      <RoyalCornerVine className="royal-corner--tr" />
      <RoyalCornerVine className="royal-corner--bl" />
      <RoyalCornerVine className="royal-corner--br" />
    </div>
  )
}

export default DesktopBackdrop
