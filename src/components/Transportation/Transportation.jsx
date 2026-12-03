import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Transportation.css'

const DEFAULT_DETAILS = {
  venue: 'Villa Aurelia',
  city: 'Rajasthan, India',
  pickupPoint: 'Bhangarh Fort',
  departureTime: '12:00 AM',
  introduction:
    'We want getting to and from the celebration to be as easy as possible.',
  pickupDetails:
    'A private bus will depart from Bhangarh Fort, taking guests directly to Villa Aurelia with plenty of time to settle in before the ceremony.',
  returnDetails:
    'At the end of the evening, return transportation to central Rajasthan will also be provided.',
  mapsUrl:
    'https://www.google.com/maps?sca_esv=2c3394e759efece4&mstk=AUtExfBIA5UVSnUQ7QkJz3fMcoH9Sq6pg52s31TV3m7lbvUle_A9YcSetkSiTbkGcZtg7mRNFh4_QF2L1DgOJRD0WQv7zNEJRznXZIoJq0m0sk-bsDOrEIv-HXahVwkHimxTLHw&hl=en&pvq=CgovbS8wd2RycXl2gAEBkAEB&fvr=1&vet=10CAAQoqAOahcKEwjg8qjs3I6YAxUAAAAAHQAAAAAQBQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x396d8522c8a74f25:0x59400bd073d17528',
}

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="transportation__crown"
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

/** Vintage royal tourer (Phantom-style): long hood, sweeping fenders, big lamps, spirit-of-ecstasy mascot. */
function RoyalCar() {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30)

  const Wheel = ({ cx }) => (
    <g>
      <circle cx={cx} cy="88" r="19" fill="#422514" fillOpacity="0.16" />
      <circle cx={cx} cy="88" r="16" stroke="#422514" strokeWidth="3.4" fill="none" />
      <circle cx={cx} cy="88" r="12.500" fill="#f7ead4" stroke="#94693a" strokeWidth="0.8" />
      {spokes.map((deg) => (
        <line
          key={deg}
          x1={cx}
          y1="82.500"
          x2={cx}
          y2="76.500"
          stroke="#94693a"
          strokeWidth="0.7"
          transform={`rotate(${deg} ${cx} 88)`}
        />
      ))}
      <circle cx={cx} cy="88" r="5.500" fill="url(#rcMetal)" stroke="#94693a" strokeWidth="0.9" />
      <circle cx={cx} cy="88" r="1.800" fill="#94693a" />
    </g>
  )

  return (
    <svg
      className="transportation__car-svg"
      viewBox="0 0 300 120"
      fill="none"
      role="img"
      aria-label="Illustration of a vintage royal touring car"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rcMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.45" stopColor="#e6cf9f" />
          <stop offset="1" stopColor="#b58a4c" />
        </linearGradient>
        <linearGradient id="rcBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf0dc" />
          <stop offset="1" stopColor="#e3c9a1" />
        </linearGradient>
      </defs>

      {/* Ground shadow and road */}
      <ellipse cx="152" cy="106" rx="124" ry="4" fill="#422514" fillOpacity="0.12" />
      <path className="transportation__car-road" d="M4 111H296" stroke="#b0884e" strokeWidth="1.2" strokeDasharray="6 7" strokeLinecap="round" />

      {/* Body tub */}
      <path
        d="M40 90V74C40 68 46 64 54 64H172L178 58L250 56C258 56 262 62 262 70V90Z"
        fill="url(#rcBody)"
        stroke="#94693a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Belt line, door seams, handle */}
      <path d="M58 77L258 73" stroke="#94693a" strokeWidth="0.8" strokeOpacity="0.7" />
      <path d="M126 64V86M160 64V86" stroke="#94693a" strokeWidth="0.8" strokeOpacity="0.7" />
      <path d="M146 72H153" stroke="#94693a" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="37" y="72" width="4" height="7" rx="1.500" fill="#b58a4c" />

      {/* Folded hood behind the seats */}
      <path
        d="M104 64C104 48 122 42 142 48C148 52 150 58 150 64Z"
        fill="#d9bb82"
        stroke="#94693a"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M112 62C114 52 124 48 136 51" stroke="#fff6dd" strokeWidth="0.8" strokeOpacity="0.8" />

      {/* Windscreen */}
      <path d="M174 61L184 34H188L180 61Z" fill="#fffaf0" fillOpacity="0.55" stroke="#94693a" strokeWidth="1.1" strokeLinejoin="round" />

      {/* Running board */}
      <rect x="124" y="90" width="62" height="3.500" rx="1.700" fill="url(#rcMetal)" stroke="#94693a" strokeWidth="0.8" />

      {/* Wheels sit behind the fenders */}
      <Wheel cx="80" />
      <Wheel cx="224" />

      {/* Rear fender */}
      <path
        d="M28 92C30 68 54 58 80 58C108 58 124 72 126 92L116 92C110 78 98 68 80 68C62 68 50 78 44 92Z"
        fill="url(#rcMetal)"
        stroke="#94693a"
        strokeWidth="1.100"
        strokeLinejoin="round"
      />
      <path d="M40 76C48 66 62 62 80 62" stroke="#fffaf0" strokeWidth="1" strokeOpacity="0.9" strokeLinecap="round" />

      {/* Front fender */}
      <path
        d="M182 92C184 68 204 58 228 58C250 58 264 72 266 92L254 92C250 78 242 68 224 68C206 68 194 78 192 92Z"
        fill="url(#rcMetal)"
        stroke="#94693a"
        strokeWidth="1.100"
        strokeLinejoin="round"
      />
      <path d="M196 76C204 66 216 62 232 63" stroke="#fffaf0" strokeWidth="1" strokeOpacity="0.9" strokeLinecap="round" />

      {/* Radiator shell and grille */}
      <path
        d="M262 56H270C272 56 273 58 273 60V89H262Z"
        fill="url(#rcMetal)"
        stroke="#94693a"
        strokeWidth="1.100"
        strokeLinejoin="round"
      />
      <path d="M264.500 61V86M267.500 61V86M270.500 61V86" stroke="#94693a" strokeWidth="0.7" strokeOpacity="0.8" />
      <rect x="261" y="91" width="15" height="3.200" rx="1.600" fill="url(#rcMetal)" stroke="#94693a" strokeWidth="0.8" />

      {/* Spirit of ecstasy */}
      <path
        d="M266 56C267 50 270 46 274 44C278 42 281 42 283 43C280 45 277 46 275 49C274 51 273 54 273 56Z"
        fill="#d9bb82"
        stroke="#94693a"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Great round headlamp */}
      <path d="M252 59V57" stroke="#94693a" strokeWidth="1.500" strokeLinecap="round" />
      <circle cx="252" cy="49" r="8.500" fill="url(#rcMetal)" stroke="#94693a" strokeWidth="1.100" />
      <circle cx="252" cy="49" r="5" fill="#fffbea" stroke="#94693a" strokeWidth="0.8" />
      <circle cx="250.500" cy="47.500" r="1.400" fill="#ffffff" />
    </svg>
  )
}

function Transportation({
  venue = DEFAULT_DETAILS.venue,
  city = DEFAULT_DETAILS.city,
  pickupPoint = DEFAULT_DETAILS.pickupPoint,
  departureTime = DEFAULT_DETAILS.departureTime,
  introduction = DEFAULT_DETAILS.introduction,
  pickupDetails = DEFAULT_DETAILS.pickupDetails,
  returnDetails = DEFAULT_DETAILS.returnDetails,
  mapsUrl = DEFAULT_DETAILS.mapsUrl,
}) {
  const sectionRef = useRef(null)

  // Slow, line-by-line reveal when the section enters view (matches the other sections)
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const lines = section.querySelectorAll('[data-transport-line]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    if (reduceMotion) return () => ctx.revert()

    gsap.set(lines, { autoAlpha: 0, y: 14 })
    const car = section.querySelector('.transportation__car')
    if (car) gsap.set(car, { autoAlpha: 0, x: -56, y: 0 })

    let played = false
    const play = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.15 })
        lines.forEach((line, index) => {
          const isCar = line === car
          tl.to(
            line,
            isCar
              ? { autoAlpha: 1, x: 0, duration: 1.7, ease: 'power3.out' }
              : { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power2.out' },
            index === 0 ? 0 : '>-0.8',
          )
        })
      })
    }

    if (!('IntersectionObserver' in window)) {
      play()
      return () => ctx.revert()
    }

    const root =
      section.closest('.invitation-page--opened') ||
      section.closest('.invitation-page') ||
      null

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play()
          observer.disconnect()
        }
      },
      { root, threshold: 0.25 },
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
      className="card-page transportation"
      aria-label="Wedding transportation"
    >
      <div className="transportation__content">
        <div data-transport-line className="transportation__crest">
          <JharokhaCrown />
        </div>

        <header data-transport-line className="transportation__header">
          <p className="transportation__eyebrow">
            <i aria-hidden="true" />
            A SPECIAL JOURNEY
            <i aria-hidden="true" />
          </p>
          <h2 className="transportation__title">Transportation</h2>
        </header>

        <p data-transport-line className="transportation__intro">
          {introduction}
        </p>

        <div data-transport-line className="transportation__stop">
          <span className="transportation__label">PICK-UP POINT</span>
          <strong className="transportation__place">{pickupPoint}</strong>
          <span className="transportation__sub">Departure at {departureTime}</span>
        </div>

        {/* The royal car drives in from the pick-up point */}
        <div data-transport-line className="transportation__car">
          <RoyalCar />
        </div>

        <div data-transport-line className="transportation__stop">
          <span className="transportation__label">ARRIVING AT</span>
          <strong className="transportation__place">{venue}</strong>
          <span className="transportation__sub">{city}</span>
        </div>

        <div data-transport-line className="transportation__notes">
          <p>{pickupDetails}</p>
          <span className="transportation__mark" aria-hidden="true" />
          <p>{returnDetails}</p>
        </div>

        <a
          data-transport-line
          className="transportation__button"
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View map for the pick-up point at ${pickupPoint}`}
        >
          <span>View pick-up point</span>
          <span className="transportation__arrow" aria-hidden="true">✦</span>
        </a>
      </div>
    </section>
  )
}

export default Transportation