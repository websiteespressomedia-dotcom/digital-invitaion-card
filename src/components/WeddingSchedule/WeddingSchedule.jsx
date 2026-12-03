import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './WeddingSchedule.css'

const DEFAULT_EVENTS = [
  {
    time: '04:30',
    period: 'PM',
    title: 'Welcome',
    description: 'A warm welcome and refreshing drinks in the garden.',
  },
  {
    time: '05:00',
    period: 'PM',
    title: 'Wedding Ceremony',
    description: 'Join us as we begin our forever together.',
  },
  {
    time: '06:00',
    period: 'PM',
    title: 'Cocktail Hour',
    description: 'Good conversations and beautiful moments on the terrace.',
  },
  {
    time: '08:00',
    period: 'PM',
    title: 'Dinner',
    description: 'An evening of delicious food and celebration.',
  },
  {
    time: '10:30',
    period: 'PM',
    title: 'Dancing',
    description: 'Let the music play. Celebrate with us into the night.',
  },
]

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="wedding-schedule__crown"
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

function WeddingSchedule({
  events = DEFAULT_EVENTS,
  heading = 'A day to remember',
  subtitle = 'A little timeline of the moments we will share.',
}) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const headLines = section.querySelectorAll('[data-schedule-head]')
    const timeline = section.querySelector('[data-schedule-timeline]')
    const items = section.querySelectorAll('[data-schedule-item]')
    const footer = section.querySelectorAll('[data-schedule-foot]')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    if (reduceMotion) {
      return () => ctx.revert()
    }

    // Hide everything up-front so nothing flashes before the entrance plays.
    gsap.set([...headLines, ...footer], { autoAlpha: 0, y: 16 })
    gsap.set(timeline, { scaleY: 0, transformOrigin: 'top center' })
    items.forEach((item) => {
      gsap.set(item.querySelector('[data-part="time"]'), { autoAlpha: 0, x: -8 })
      gsap.set(item.querySelector('[data-part="node"]'), { scale: 0 })
      gsap.set(item.querySelector('[data-part="card"]'), { autoAlpha: 0, y: 14 })
    })

    let played = false
    const play = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.15 })

        tl.to(headLines, {
          autoAlpha: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.16,
          ease: 'power2.out',
        })

        // The gold thread draws itself down the page...
        tl.addLabel('draw', '-=0.5')
        tl.to(
          timeline,
          { scaleY: 1, duration: 0.9 + items.length * 0.3, ease: 'none' },
          'draw',
        )

        // ...and each moment lights up as the thread reaches it.
        items.forEach((item, index) => {
          const at = `draw+=${0.1 + index * 0.3}`
          tl.to(
            item.querySelector('[data-part="node"]'),
            { scale: 1, duration: 0.5, ease: 'power2.out' },
            at,
          )
          tl.to(
            item.querySelector('[data-part="time"]'),
            { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power2.out' },
            at,
          )
          tl.to(
            item.querySelector('[data-part="card"]'),
            { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' },
            `${at}+=0.08`,
          )
        })

        tl.to(
          footer,
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power2.out' },
          '-=0.6',
        )
      })
    }

    if (!('IntersectionObserver' in window)) {
      play()
      return () => ctx.revert()
    }

    // The invitation scrolls inside .invitation-page, so use it as the observer root.
    const scrollRoot =
      section.closest('.invitation-page--opened') ||
      section.closest('.invitation-page') ||
      null

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.22) {
          play()
          observer.disconnect()
        }
      },
      { root: scrollRoot, threshold: [0.22, 0.4] },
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
      className="wedding-schedule"
      aria-labelledby="wedding-schedule-title"
    >
      <div className="wedding-schedule__inner">
        <header className="wedding-schedule__header">
          <div data-schedule-head className="wedding-schedule__crest">
            <JharokhaCrown />
          </div>

          <span data-schedule-head className="wedding-schedule__eyebrow">
            <i aria-hidden="true" />
            THE CELEBRATION
            <i aria-hidden="true" />
          </span>

          <h2
            data-schedule-head
            id="wedding-schedule-title"
            className="wedding-schedule__title"
          >
            {heading}
          </h2>

          <p data-schedule-head className="wedding-schedule__subtitle">
            {subtitle}
          </p>
        </header>

        <div className="wedding-schedule__list" aria-label="Wedding day itinerary">
          <span
            data-schedule-timeline
            className="wedding-schedule__timeline"
            aria-hidden="true"
          />

          {events.map((event) => (
            <article
              className="wedding-event"
              data-schedule-item
              key={`${event.time}-${event.title}`}
            >
              <div data-part="time" className="wedding-event__time">
                <span>{event.time}</span>
                <small>{event.period}</small>
              </div>

              <span data-part="node" className="wedding-event__node" aria-hidden="true" />

              <div data-part="card" className="wedding-event__card">
                <h3 className="wedding-event__title">{event.title}</h3>
                <p className="wedding-event__description">{event.description}</p>
              </div>
            </article>
          ))}
        </div>

        <footer className="wedding-schedule__footer">
          <div data-schedule-foot className="wedding-schedule__divider" aria-hidden="true">
            <RoyalFiligreeDivider />
          </div>
          <p data-schedule-foot>
            WE CAN&rsquo;T WAIT TO CELEBRATE WITH YOU <span aria-hidden="true">✦</span>
          </p>
        </footer>
      </div>
    </section>
  )
}

export default WeddingSchedule