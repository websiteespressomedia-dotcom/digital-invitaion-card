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

const ROYAL_VILLA_IMAGE = '/images/gallery/golden-royal-villa.png'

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
          {showImage ? (
            <>
              <span className="location-section__window-frame" aria-hidden="true" />
              <span className="location-section__window-inlay" aria-hidden="true" />
              <span className="location-section__gem location-section__gem--left" aria-hidden="true" />
              <span className="location-section__gem location-section__gem--right" aria-hidden="true" />
              <div className="location-section__image-wrap">
                <img
                  className="location-section__venue-image"
                  src={venueImage}
                  alt={`${venueName} venue`}
                  loading="lazy"
                  onError={() => setImageFailed(true)}
                />
              </div>
            </>
          ) : (
            <img
              className="location-section__villa-image"
              src={ROYAL_VILLA_IMAGE}
              alt={`${venueName} royal villa illustration`}
              draggable="false"
            />
          )}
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