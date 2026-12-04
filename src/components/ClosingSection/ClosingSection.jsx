import { useEffect, useRef, useState } from 'react'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './ClosingSection.css'

/** Antique-gold wax seal with a cream monogram. */
function WaxSealBadge({ monogram = 'B & G' }) {
  return (
    <div className="closing-seal" role="img" aria-label={`Wedding wax seal ${monogram}`}>
      <svg
        className="closing-seal__art"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="closing-wax-fill" cx="38%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#c9a066" />
            <stop offset="100%" stopColor="#9c7040" />
          </radialGradient>
        </defs>

        {/* Hand-poured wax edge */}
        <path
          d="M60 5
             C66 8 70 5 75 9
             C80 13 85 12 88 18
             C94 21 96 26 96 32
             C102 37 102 43 100 49
             C105 55 104 62 100 67
             C103 74 100 80 94 84
             C94 91 88 96 82 97
             C78 104 72 105 66 103
             C60 109 53 108 48 103
             C41 106 35 103 32 97
             C25 96 21 91 21 84
             C14 80 13 73 17 67
             C12 61 14 54 19 49
             C16 42 19 36 25 32
             C25 25 30 20 37 19
             C40 12 46 10 52 12
             C55 7 58 6 60 5Z"
          fill="url(#closing-wax-fill)"
        />

        {/* Pressed inner ring */}
        <circle cx="60" cy="58" r="30" stroke="#f3e2c0" strokeWidth="0.9" strokeOpacity="0.65" />
        <circle cx="60" cy="58" r="27" stroke="#f3e2c0" strokeWidth="0.6" strokeOpacity="0.4" strokeDasharray="1.5 2.5" />

        <text
          x="60"
          y="65"
          textAnchor="middle"
          fill="#fff3dc"
          fontFamily="'Playfair Display', Georgia, serif"
          fontStyle="italic"
          fontSize={monogram.length > 5 ? '16' : '21'}
          letterSpacing=".4"
        >
          {monogram}
        </text>
      </svg>
    </div>
  )
}

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="closing-section__crown"
      viewBox="0 0 220 58"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="110" cy="3" r="1.6" fill="currentColor" />
      <path
        d="M110 5C114 9 115 12 110 16C105 12 106 9 110 5Z"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M104 18H116C117 22 114.500 25 110 25C105.500 25 103 22 104 18Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="110" cy="21" r="1.4" fill="currentColor" />
      <path
        d="M14 55C30 42 48 38 64 43C74 33 92 28 110 28C128 28 146 33 156 43C172 38 190 42 206 55"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />
      <path
        d="M32 55C48 46 62 45 74 47C88 40 100 38 110 38C120 38 132 40 146 47C158 45 172 46 188 55"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2.5 3"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <circle cx="64" cy="51" r="1.6" fill="currentColor" fillOpacity="0.7" />
      <circle cx="156" cy="51" r="1.6" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M110 41L113 46L110 51L107 46Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  )
}

function ClosingSection({
  brideName = 'Bride Name',
  groomName = 'Groom Name',
  weddingDate = 'Wedding Date',
  monogram,
}) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const initials =
    monogram ||
    `${brideName?.trim()?.charAt(0) || 'B'} & ${groomName?.trim()?.charAt(0) || 'G'}`

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`card-page closing-section ${isVisible ? 'is-visible' : ''}`}
      aria-label="Wedding closing message"
    >
      <div className="closing-section__content">
        <div className="closing-section__crest">
          <JharokhaCrown />
        </div>

        <div className="closing-section__badge-wrap">
          <WaxSealBadge monogram={initials} />
        </div>

        <p className="closing-section__message">
          We can&rsquo;t wait to celebrate with you.
        </p>

        <div className="closing-section__signature">
          <span className="closing-section__with-love">With love,</span>

          <h2 className="closing-section__names">
            <span>{brideName}</span>
            <span className="closing-section__ampersand" aria-hidden="true">
              <i />
              &amp;
              <i />
            </span>
            <span>{groomName}</span>
          </h2>
        </div>

        <p className="closing-section__date">
          <span aria-hidden="true">✦</span>
          {weddingDate}
          <span aria-hidden="true">✦</span>
        </p>

        <div className="closing-section__divider" aria-hidden="true">
          <RoyalFiligreeDivider />
        </div>
      </div>

      <footer className="closing-section__footer">
        <span>Designed &amp; Developed by </span>
        <a
          href="https://espressomedia.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          The Espresso Media
        </a>
      </footer>
    </section>
  )
}

export default ClosingSection