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

const ROYAL_CAR_IMAGE = '/images/gallery/golden-royal-car.png'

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
          <img
            className="transportation__car-image"
            src={ROYAL_CAR_IMAGE}
            alt="Illustration of a vintage royal touring car"
            draggable="false"
          />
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