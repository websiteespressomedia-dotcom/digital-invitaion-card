import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './WhereToStay.css'

const DEFAULT_HOTELS = [
  {
    id: 'grand-hotel-del-gianicolo',
    name: 'Grand Hotel del Gianicolo',
    area: 'GIANICOLO, ROME',
    recommendedStay: '19 – 21 May 2027',
    guestRate: '',
    parking: 'Parking available on site',
    description:
      'Just moments from the venue, offering an elegant and convenient stay surrounded by the greenery of the Gianicolo.',
    bookingUrl: 'https://maps.app.goo.gl/5u8Sak9uSxT34Y1c8',
  },
  {
    id: 'donna-camilla-savelli',
    name: 'Donna Camilla Savelli',
    area: 'TRASTEVERE, ROME',
    recommendedStay: '19 – 21 May 2027',
    guestRate: '',
    parking: 'Parking available on site',
    description:
      'A charming historic hotel in Trastevere, combining Roman character with a peaceful and refined atmosphere.',
    bookingUrl: 'https://maps.app.goo.gl/5u8Sak9uSxT34Y1c8',
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="where-to-stay__crown"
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

function HotelPanel({ hotel, index }) {
  const hasBookingLink = Boolean(hotel.bookingUrl)

  const details = [
    hotel.recommendedStay && ['RECOMMENDED STAY', hotel.recommendedStay],
    hotel.guestRate && ['WEDDING GUEST RATE', hotel.guestRate],
    hotel.parking && ['PARKING', hotel.parking],
  ].filter(Boolean)

  return (
    <article
      className="stay-hotel"
      data-stay-group
      aria-label={`${hotel.name} accommodation`}
    >
      {/* Quiet numeral between two thin gold lines */}
      <div data-stay-line className="stay-hotel__numeral" aria-hidden="true">
        <i />
        <b>{ROMAN[index] || String(index + 1)}</b>
        <i />
      </div>

      <p data-stay-line className="stay-hotel__area">{hotel.area}</p>
      <h3 data-stay-line className="stay-hotel__name">{hotel.name}</h3>

      {details.length > 0 && (
        <div data-stay-line className="stay-hotel__details">
          {details.map(([label, value]) => (
            <div className="stay-hotel__detail" key={label}>
              <span className="stay-hotel__label">{label}</span>
              <strong className="stay-hotel__value">{value}</strong>
            </div>
          ))}
        </div>
      )}

      {hotel.description && (
        <p data-stay-line className="stay-hotel__description">
          {hotel.description}
        </p>
      )}

      <button
        data-stay-line
        type="button"
        className={`stay-hotel__booking${hasBookingLink ? '' : ' stay-hotel__booking--pending'}`}
        disabled={!hasBookingLink}
        onClick={() => {
          if (hotel.bookingUrl) {
            window.open(hotel.bookingUrl, '_blank', 'noopener,noreferrer')
          }
        }}
        aria-label={
          hasBookingLink
            ? `Book your stay at ${hotel.name}`
            : `Booking link for ${hotel.name} has not been added yet`
        }
        title={
          hasBookingLink
            ? `Book your stay at ${hotel.name}`
            : 'Add this hotel’s bookingUrl to enable booking'
        }
      >
        <span>Book your stay</span>
        <span className="stay-hotel__arrow" aria-hidden="true">✦</span>
      </button>
    </article>
  )
}

function findScrollRoot(element) {
  let parent = element?.parentElement

  while (parent && parent !== document.body) {
    const style = window.getComputedStyle(parent)

    if (
      /(auto|scroll|overlay)/.test(style.overflowY) &&
      parent.scrollHeight > parent.clientHeight + 1
    ) {
      return parent
    }

    parent = parent.parentElement
  }

  return null
}

function WhereToStay({ hotels = DEFAULT_HOTELS }) {
  const sectionRef = useRef(null)

  // Header and each hotel reveal line by line as they scroll into view.
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    const root =
      section.closest('.invitation-page--opened') || findScrollRoot(section)

    const groups = section.querySelectorAll('[data-stay-group]')
    const observers = []
    const contexts = []

    groups.forEach((group) => {
      const lines = group.querySelectorAll('[data-stay-line]')
      gsap.set(lines, { autoAlpha: 0, y: 14 })

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return

          const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.1 })
            lines.forEach((line, index) => {
              tl.to(
                line,
                { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' },
                index === 0 ? 0 : '>-0.78',
              )
            })
          }, group)

          contexts.push(ctx)
          observer.disconnect()
        },
        { root, threshold: 0.18 },
      )

      observer.observe(group)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
      contexts.forEach((ctx) => ctx.revert())
      gsap.set(section.querySelectorAll('[data-stay-line]'), { clearProps: 'all' })
    }
  }, [hotels])

  if (!hotels?.length) return null

  return (
    <section
      ref={sectionRef}
      className="card-page where-to-stay"
      aria-label="Where to stay"
    >
      <div className="where-to-stay__content">
        <header data-stay-group className="where-to-stay__header">
          <div data-stay-line className="where-to-stay__crest">
            <JharokhaCrown />
          </div>

          <p data-stay-line className="where-to-stay__eyebrow">
            <i aria-hidden="true" />
            A THOUGHTFUL GUIDE
            <i aria-hidden="true" />
          </p>

          <h2 data-stay-line className="where-to-stay__title">
            Where to Stay
          </h2>

          <p data-stay-line className="where-to-stay__intro">
            For those joining us from out of town, we&rsquo;ve selected
            beautiful places to stay close to the celebration.
          </p>
        </header>

        <div className="where-to-stay__hotels">
          {hotels.map((hotel, index) => (
            <div className="where-to-stay__entry" key={hotel.id || `${hotel.name}-${index}`}>
              {index > 0 && <span className="where-to-stay__between" aria-hidden="true" />}
              <HotelPanel hotel={hotel} index={index} />
            </div>
          ))}
        </div>

        <footer data-stay-group className="where-to-stay__footer">
          <div data-stay-line className="where-to-stay__divider" aria-hidden="true">
            <RoyalFiligreeDivider />
          </div>
          <p data-stay-line>
            WE LOOK FORWARD TO WELCOMING YOU <span aria-hidden="true">✦</span>
          </p>
        </footer>
      </div>
    </section>
  )
}

export default WhereToStay