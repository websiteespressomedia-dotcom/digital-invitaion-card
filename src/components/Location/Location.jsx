import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './Location.css'

// Replace this with the Google Maps share link for the venue.
// You can also pass mapsUrl as a prop from App.jsx.
const DEFAULT_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Villa+Aurelia+Rome+Italy'

/* ==========================================================================
   Ornaments
   ========================================================================== */

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="location-section__crown"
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

function PinIcon() {
  return (
    <svg
      className="location-section__pin"
      viewBox="0 0 16 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 1C4.400 1 2 3.600 2 6.800C2 11 8 18.500 8 18.500C8 18.500 14 11 14 6.800C14 3.600 11.600 1 8 1Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="8" cy="6.800" r="2.100" fill="currentColor" />
    </svg>
  )
}

/** Fallback illustration: a Mughal palace with domes and chhatris at golden hour. */
function PalaceIllustration() {
  const wingWindows = [66, 84, 176, 194]

  return (
    <svg
      className="location__palace-illustration"
      viewBox="0 0 260 232"
      role="img"
      aria-label="Illustration of a royal palace with golden domes and gardens"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="locSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dfc9" />
          <stop offset="0.6" stopColor="#fbeedd" />
          <stop offset="1" stopColor="#f3dcc6" />
        </linearGradient>
        <radialGradient id="locSun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6dd" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6dd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="locWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf0df" />
          <stop offset="1" stopColor="#e3c9a5" />
        </linearGradient>
        <linearGradient id="locDome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0dcaa" />
          <stop offset="0.5" stopColor="#c9a05e" />
          <stop offset="1" stopColor="#9c7239" />
        </linearGradient>
      </defs>

      <rect width="260" height="232" fill="url(#locSky)" />
      <circle cx="130" cy="70" r="70" fill="url(#locSun)" />

      {/* Distant garden mounds */}
      <path d="M0 176C40 158 70 164 100 170C150 160 200 156 260 172V210H0Z" fill="#c9b79a" opacity=".32" />

      {/* Cypress trees */}
      <g fill="#8f9b80" opacity=".72">
        <path d="M28 204C18 180 22 150 28 128C34 150 38 180 28 204Z" />
        <path d="M232 204C222 180 226 150 232 128C238 150 242 180 232 204Z" />
        <path d="M46 204C40 188 42 170 46 156C50 170 52 188 46 204Z" opacity=".7" />
        <path d="M214 204C208 188 210 170 214 156C218 170 220 188 214 204Z" opacity=".7" />
      </g>

      {/* Wings */}
      <rect x="58" y="116" width="144" height="88" fill="url(#locWall)" stroke="#a8793f" strokeWidth="1.2" />
      <path d="M54 116H206" stroke="#a8793f" strokeWidth="2" />
      <path d="M58 112H202" stroke="#b58a4c" strokeWidth="3.500" strokeDasharray="4 3" />
      <path d="M58 150H202" stroke="#c9a46e" strokeWidth="0.9" />

      {/* Wing windows */}
      {wingWindows.map((x) => (
        <g key={x}>
          <path
            d={`M${x} 142V128Q${x + 6} 116 ${x + 12} 128V142Z`}
            fill="#c9a46e"
            stroke="#94693a"
            strokeWidth="1"
          />
          <path
            d={`M${x} 176V162Q${x + 6} 150 ${x + 12} 162V176Z`}
            fill="#c9a46e"
            stroke="#94693a"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Side chhatris */}
      {[72, 188].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 13} 112H${cx + 13}`} stroke="#94693a" strokeWidth="1.4" />
          <path d={`M${cx - 10} 112V96M${cx + 10} 112V96M${cx} 112V96`} stroke="#a8793f" strokeWidth="1.600" />
          <path d={`M${cx - 13} 96Q${cx} 70 ${cx + 13} 96Z`} fill="url(#locDome)" stroke="#94693a" strokeWidth="1" />
          <path d={`M${cx} 79V70`} stroke="#94693a" strokeWidth="1" />
          <circle cx={cx} cy="68" r="1.800" fill="#94693a" />
        </g>
      ))}

      {/* Central tower */}
      <rect x="98" y="84" width="64" height="120" fill="url(#locWall)" stroke="#a8793f" strokeWidth="1.2" />
      <path d="M94 88H166" stroke="#a8793f" strokeWidth="2" />
      <path d="M115 84V74H145V84" stroke="#a8793f" strokeWidth="1.200" fill="none" />

      {/* Onion dome and kalash */}
      <path
        d="M106 84C100 62 118 56 130 36C142 56 160 62 154 84Z"
        fill="url(#locDome)"
        stroke="#94693a"
        strokeWidth="1.2"
      />
      <path d="M130 36V22" stroke="#94693a" strokeWidth="1.200" />
      <path d="M130 14C133 18 133 20 130 23C127 20 127 18 130 14Z" fill="#c9a05e" stroke="#94693a" strokeWidth="0.8" />
      <path d="M118 62Q130 70 142 62" stroke="#f8e8bf" strokeWidth="0.9" fill="none" opacity=".8" />

      {/* Tower upper window */}
      <path d="M122 112V100Q130 88 138 100V112Z" fill="#c9a46e" stroke="#94693a" strokeWidth="1" />

      {/* Grand entrance iwan */}
      <path d="M110 204V158Q130 122 150 158V204Z" fill="#b98f58" stroke="#94693a" strokeWidth="1.200" />
      <path d="M117 204V162Q130 138 143 162V204Z" fill="#e9d4ae" stroke="#a8793f" strokeWidth="1" />
      <path d="M130 140V204" stroke="#c9a46e" strokeWidth="0.7" />

      {/* Steps */}
      <path d="M104 204H156L162 210H98Z" fill="#ead9bd" stroke="#a8793f" strokeWidth="0.9" />
      <path d="M98 210H162L168 216H92Z" fill="#f2e5cf" stroke="#a8793f" strokeWidth="0.9" />

      {/* Reflecting pool + gardens */}
      <path d="M80 220C100 214 160 214 180 220C160 228 100 228 80 220Z" fill="#e9d9c4" stroke="#b58a4c" strokeWidth="0.8" opacity=".9" />
      <path d="M104 221H156" stroke="#fff8ea" strokeWidth="0.9" opacity=".8" />
      <g fill="#9eaa91" opacity=".7">
        <path d="M60 204Q74 186 90 204Z" />
        <path d="M170 204Q186 186 200 204Z" />
      </g>
      <g fill="#c98f86" opacity=".8">
        <circle cx="68" cy="199" r="2.200" />
        <circle cx="80" cy="196" r="1.800" />
        <circle cx="181" cy="196" r="1.800" />
        <circle cx="192" cy="199" r="2.200" />
      </g>
    </svg>
  )
}

/* ==========================================================================
   Section
   ========================================================================== */

function Location({
  venueName = 'Villa Aurelia',
  city = 'ROME, ITALY',
  description = "Set in one of Rome's most beautiful corners, Villa Aurelia will be the setting for our celebration, surrounded by historic gardens and overlooking the Eternal City.",
  arrivalNote = 'We recommend arriving a little early to settle in and enjoy the surroundings before the celebration begins.',
  venueImage = '',
  mapsUrl = DEFAULT_MAPS_URL,
}) {
  const sectionRef = useRef(null)
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(venueImage) && !imageFailed

  // Slow line-by-line reveal when the section enters view (matches the other sections)
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const lines = section.querySelectorAll('[data-location-line]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    if (reduceMotion) {
      gsap.set(lines, { autoAlpha: 1, y: 0 })
      return () => ctx.revert()
    }

    gsap.set(lines, { autoAlpha: 0, y: 14 })

    let played = false
    const play = () => {
      if (played) return
      played = true
      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.15 })
        lines.forEach((line, index) => {
          tl.to(
            line,
            { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power2.out' },
            index === 0 ? 0 : '>-0.85',
          )
        })
      })
    }

    if (!('IntersectionObserver' in window)) {
      play()
      return () => ctx.revert()
    }

    const root = section.closest('.invitation-page--opened') || null
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play()
          observer.disconnect()
        }
      },
      { root, threshold: 0.3 },
    )
    observer.observe(section)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="card-page location-section"
      aria-label="Wedding location"
    >
      <div className="location-section__content">
        <div data-location-line="crown" className="location-section__crest">
          <JharokhaCrown />
        </div>

        <div data-location-line="heading" className="location-section__heading">
          <p className="location-section__eyebrow">
            <i aria-hidden="true" />
            THE PLACE
            <i aria-hidden="true" />
          </p>
          <h2 className="location-section__title">Location</h2>
        </div>

        {/* Venue name: pure typography, no box */}
        <div data-location-line="venue" className="location-section__venue-block">
          <p className="location-section__venue">{venueName}</p>
          <p className="location-section__city">
            <i aria-hidden="true" />
            <PinIcon />
            <span>{city}</span>
            <i aria-hidden="true" />
          </p>
        </div>

        <div data-location-line="copy" className="location-section__copy">
          <p>{description}</p>
          <span className="location-section__copy-mark" aria-hidden="true" />
          <p>{arrivalNote}</p>
        </div>

        {/* Jharokha window with the venue picture */}
        <div data-location-line="image" className="location-section__window">
          <span className="location-section__window-frame" aria-hidden="true" />
          <span className="location-section__window-inlay" aria-hidden="true" />
          <span className="location-section__gem location-section__gem--left" aria-hidden="true" />
          <span className="location-section__gem location-section__gem--right" aria-hidden="true" />
          <div className="location-section__image-wrap">
            {showImage ? (
              <img
                className="location-section__venue-image"
                src={venueImage}
                alt={`${venueName} venue`}
                loading="lazy"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <PalaceIllustration />
            )}
          </div>
        </div>

        <a
          data-location-line="directions"
          className="location-section__directions"
          href={mapsUrl || DEFAULT_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${venueName}`}
        >
          <span>Get directions</span>
          <span className="location-section__arrow" aria-hidden="true">✦</span>
        </a>

        <div className="location-section__divider" aria-hidden="true">
          <RoyalFiligreeDivider />
        </div>

        <p className="location-section__footer">
          WE LOOK FORWARD TO WELCOMING YOU <span aria-hidden="true">✦</span>
        </p>
      </div>
    </section>
  )
}

export default Location