import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Transportation.css'

const DEFAULT_DETAILS = {
  venue: 'Hawa Mahal',
  city: 'Rajasthan, India',
  pickupPoint: 'Bhangarh Fort',
  departureTime: '12:00 AM',
  introduction:
    'We want getting to and from the celebration to be as easy as possible.',
  pickupDetails:
    'A private bus will depart from Bhangarh Fort, taking guests directly to Hawa Mahal with plenty of time to settle in before the ceremony.',
  returnDetails:
    'At the end of the evening, return transportation to central Rajasthan will also be provided.',
  mapsUrl:
    'https://www.google.com/maps/place/Hawa+Mahal/@26.9240505,75.8218435,17z/data=!4m22!1m15!4m14!1m6!1m2!1s0x396db14b1bd30ba5:0x860e5d531eccb20c!2sHawa+Mahal,+Hawa+Mahal+Rd,+Badi+Choupad,+J.D.A.+Market,+Pink+City,+Jaipur,+Jaipur+Nagar+Nigam+Area,+Rajasthan+302002!2m2!1d75.8267144!2d26.9240458!1m6!1m2!1s0x396db14b1bd30ba5:0x860e5d531eccb20c!2sHawa+Mahal,+Hawa+Mahal+Rd,+Badi+Choupad,+J.D.A.+Market,+Pink+City,+Jaipur,+Jaipur+Nagar+Nigam+Area,+Rajasthan+302002!2m2!1d75.8267144!2d26.9240458!3m5!1s0x396db14b1bd30ba5:0x860e5d531eccb20c!8m2!3d26.9240458!4d75.8267144!16zL20vMDZrN3Fj?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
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
const DEPARTURE_FORT_IMAGE = '/images/gallery/departure_fort.png'
const DESTINATION_FORT_IMAGE = '/images/gallery/destination_fort.png'

const ROUTE_VIEW_W = 332
const ROUTE_VIEW_H = 224
const ROUTE_PATH_D = 'M 106 46 C 162 46, 168 112, 224 112'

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
  const routeRef = useRef(null)
  const solidRouteRef = useRef(null)
  const carMoverRef = useRef(null)
  const endPulseRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const lines = section.querySelectorAll('[data-transport-line]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    const pathEl = routeRef.current
    const solidEl = solidRouteRef.current
    const carEl = carMoverRef.current
    const pulseEl = endPulseRef.current

    // Follow exact tangent angle of the curve so wheels remain planted cleanly down slopes
    const applyRouteProgress = (progress) => {
      if (!pathEl || !carEl || !solidEl) return
      const total = pathEl.getTotalLength()
      const clamped = Math.max(0, Math.min(1, progress))
      const dist = clamped * total
      const pt = pathEl.getPointAtLength(dist)
      const ptNext = pathEl.getPointAtLength(Math.min(total, dist + 6))
      const ptPrev = pathEl.getPointAtLength(Math.max(0, dist - 6))
      const angleDeg = (Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x) * 180) / Math.PI

      solidEl.style.strokeDasharray = `${total}`
      solidEl.style.strokeDashoffset = `${total * (1 - clamped)}`

      carEl.style.left = `${(pt.x / ROUTE_VIEW_W) * 100}%`
      carEl.style.top = `${(pt.y / ROUTE_VIEW_H) * 100}%`
      carEl.style.transform = `translate(-50%, -84%) rotate(${angleDeg.toFixed(2)}deg)`
    }

    if (reduceMotion) {
      applyRouteProgress(1)
      return () => ctx.revert()
    }

    gsap.set(lines, { autoAlpha: 0, y: 14 })
    applyRouteProgress(0)
    if (carEl) gsap.set(carEl, { autoAlpha: 0 })
    if (solidEl) gsap.set(solidEl, { autoAlpha: 1 })
    if (pulseEl) gsap.set(pulseEl, { scale: 0.65, autoAlpha: 0 })

    let played = false
    const play = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.14 })
        lines.forEach((line, index) => {
          tl.to(
            line,
            { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power2.out' },
            index === 0 ? 0 : '>-0.72',
          )
        })

        // Smooth continuous loop: car follows road angle perfectly, then gently fades before restarting
        const driver = { t: 0 }
        const driveLoop = gsap.timeline({ repeat: -1, repeatDelay: 1.4 })
        driveLoop
          .call(() => {
            driver.t = 0
            applyRouteProgress(0)
          })
          .to([carEl, solidEl], { autoAlpha: 1, duration: 0.45, ease: 'power1.out' }, 0)
          .to(
            driver,
            {
              t: 1,
              duration: 4.1,
              ease: 'sine.inOut',
              onUpdate: () => applyRouteProgress(driver.t),
            },
            0.25,
          )
          .fromTo(
            pulseEl,
            { scale: 0.65, autoAlpha: 0.85 },
            { scale: 1.9, autoAlpha: 0, duration: 1.0, ease: 'power2.out' },
            4.1,
          )
          .to([carEl, solidEl], { autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, 5.4)

        tl.add(driveLoop, 0.45)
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

        {/* Open, congestion-free Fort-to-Fort Map Route with driving car */}
        <div data-transport-line className="transportation__map-stage">
          <svg
            className="transportation__route-svg"
            viewBox={`0 0 ${ROUTE_VIEW_W} ${ROUTE_VIEW_H}`}
            fill="none"
            aria-hidden="true"
          >
            {/* Soft antique compass rings behind the center road */}
            <circle cx="166" cy="79" r="46" stroke="rgba(166, 120, 60, 0.14)" strokeWidth="0.8" strokeDasharray="2 3" />
            <circle cx="166" cy="79" r="24" stroke="rgba(166, 120, 60, 0.12)" strokeWidth="0.7" />

            {/* Dotted base route between Departure Fort -> Destination Fort */}
            <path
              ref={routeRef}
              d={ROUTE_PATH_D}
              stroke="rgba(148, 105, 58, 0.42)"
              strokeWidth="2.2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />

            {/* Solid single gold line progressively revealed behind the driving car */}
            <path
              ref={solidRouteRef}
              d={ROUTE_PATH_D}
              stroke="#8d6338"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            <circle cx="106" cy="46" r="4.2" fill="#fffaf1" stroke="#8d6338" strokeWidth="1.5" />
            <circle cx="224" cy="112" r="4.4" fill="#8d6338" />
          </svg>

          <span
            ref={endPulseRef}
            className="transportation__route-pulse"
            aria-hidden="true"
          />

          {/* Departure Fort top-left with small fort caption underneath */}
          <figure className="transportation__landmark transportation__landmark--origin">
            <img
              src={DEPARTURE_FORT_IMAGE}
              alt={pickupPoint}
              draggable="false"
            />
            <figcaption>
              <strong>{pickupPoint}</strong>
              <span>{departureTime}</span>
            </figcaption>
          </figure>

          {/* Destination Fort bottom-right with small fort caption underneath */}
          <figure className="transportation__landmark transportation__landmark--dest">
            <img
              src={DESTINATION_FORT_IMAGE}
              alt={venue}
              draggable="false"
            />
            <figcaption>
              <strong>{venue}</strong>
              <span>{city}</span>
            </figcaption>
          </figure>

          {/* Royal touring car driving smoothly between both forts inside screen bounds */}
          <div ref={carMoverRef} className="transportation__car" aria-hidden="true">
            <img
              className="transportation__car-image"
              src={ROYAL_CAR_IMAGE}
              alt="Illustration of a vintage royal touring car"
              draggable="false"
            />
          </div>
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
