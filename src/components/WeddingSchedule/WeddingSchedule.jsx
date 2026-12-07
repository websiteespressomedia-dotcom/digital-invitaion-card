import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './WeddingSchedule.css'

const DEFAULT_EVENTS = [
  {
    time: '04:30',
    period: 'PM',
    title: 'Welcome',
    imgUrl: '/images/gallery/welcome_icon.png',
    description: 'A warm welcome and refreshing drinks in the garden.',
  },
  {
    time: '05:00',
    period: 'PM',
    title: 'Wedding Ceremony',
    imgUrl: '/images/gallery/ceremony_icon.png',
    description: 'Join us as we begin our forever together.',
  },
  {
    time: '06:00',
    period: 'PM',
    title: 'Cocktail Hour',
    imgUrl: '/images/gallery/cocktail_icon.png',
    description: 'Good conversations and beautiful moments on the terrace.',
  },
  {
    time: '08:00',
    period: 'PM',
    title: 'Dinner',
    imgUrl: '/images/gallery/dinner_icon.png',
    description: 'An evening of delicious food and celebration.',
  },
  {
    time: '10:30',
    period: 'PM',
    title: 'Dancing',
    imgUrl: '/images/gallery/dancing_icon.png',
    description: 'Let the music play. Celebrate with us into the night.',
  },
]

function WeddingSchedule({
  events = DEFAULT_EVENTS,
  heading = 'A day to remember',
  subtitle = "A little timeline of the moments we'll all share.",
}) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const curtainLeft = section.querySelector('[data-curtain-left]')
    const curtainRight = section.querySelector('[data-curtain-right]')
    const curtainFrame = section.querySelector('[data-curtain-frame]')
    const headLines = section.querySelectorAll('[data-schedule-head]')
    const timeline = section.querySelector('[data-schedule-timeline]')
    const items = section.querySelectorAll('[data-schedule-item]')
    const footer = section.querySelectorAll('[data-schedule-foot]')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    if (reduceMotion) {
      gsap.set([curtainLeft, curtainRight], { autoAlpha: 0, display: 'none' })
      gsap.set(curtainFrame, { autoAlpha: 1, scale: 1 })
      gsap.set([...headLines, ...footer], { autoAlpha: 1, y: 0 })
      return () => ctx.revert()
    }

    // Closed state on load: closed panels meet flush down center; open frame & content wait behind.
    gsap.set(curtainLeft, { xPercent: 0, scaleX: 1, skewY: 0, autoAlpha: 1 })
    gsap.set(curtainRight, { xPercent: 0, scaleX: 1, skewY: 0, autoAlpha: 1 })
    gsap.set(curtainFrame, { autoAlpha: 0, scale: 1.02 })
    gsap.set([...headLines, ...footer], { autoAlpha: 0, y: 14 })
    gsap.set(timeline, { scaleY: 0, transformOrigin: 'top center' })
    items.forEach((item) => {
      gsap.set(item.querySelector('[data-part="time"]'), { autoAlpha: 0, x: -8 })
      gsap.set(item.querySelector('[data-part="node"]'), { scale: 0 })
      gsap.set(item.querySelector('[data-part="card"]'), { autoAlpha: 0, y: 12 })
    })

    let played = false
    const play = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.14 })

        // 1. Part both real champagne-silk panels smoothly outward with natural drape gather
        tl.to(
          curtainLeft,
          {
            xPercent: -78,
            scaleX: 0.28,
            skewY: -1.5,
            duration: 1.9,
            ease: 'power3.inOut',
          },
          0,
        )
        tl.to(
          curtainRight,
          {
            xPercent: 78,
            scaleX: 0.28,
            skewY: 1.5,
            duration: 1.9,
            ease: 'power3.inOut',
          },
          0,
        )

        // Blend gathered panels seamlessly into the real tied-back gold-tassel curtain frame
        tl.to(
          curtainFrame,
          { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          0.55,
        )
        tl.to(
          [curtainLeft, curtainRight],
          { autoAlpha: 0, duration: 1.05, ease: 'sine.inOut' },
          0.72,
        )

        // 2. Unveil the schedule header & golden timeline down the sunlit open stage
        tl.to(
          headLines,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: 'power2.out',
          },
          0.62,
        )

        tl.addLabel('draw', 0.98)
        tl.to(
          timeline,
          { scaleY: 1, duration: 0.8 + items.length * 0.24, ease: 'none' },
          'draw',
        )

        items.forEach((item, index) => {
          const at = `draw+=${0.08 + index * 0.24}`
          tl.to(
            item.querySelector('[data-part="node"]'),
            { scale: 1, duration: 0.45, ease: 'power2.out' },
            at,
          )
          tl.to(
            item.querySelector('[data-part="time"]'),
            { autoAlpha: 1, x: 0, duration: 0.65, ease: 'power2.out' },
            at,
          )
          tl.to(
            item.querySelector('[data-part="card"]'),
            { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            `${at}+=0.06`,
          )
        })

        tl.to(
          footer,
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out' },
          '-=0.5',
        )
      })
    }

    if (!('IntersectionObserver' in window)) {
      play()
      return () => ctx.revert()
    }

    // Keep curtain closed until the guest scrolls meaningfully into WeddingSchedule
    const scrollRoot =
      section.closest('.invitation-page--opened') ||
      section.closest('.invitation-page') ||
      null

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.34) {
          play()
          observer.disconnect()
        }
      },
      { root: scrollRoot, threshold: [0.1, 0.34, 0.6] },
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
          <div data-schedule-head className="wedding-schedule__crest" aria-hidden="true">
            <RoyalFiligreeDivider />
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
                {event.imgUrl && (
                  <img
                    className="wedding-event__icon"
                    src={event.imgUrl}
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                  />
                )}
                <span className="wedding-event__clock">
                  {event.time} <small>{event.period}</small>
                </span>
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
            <span aria-hidden="true">✦</span> WE CAN&rsquo;T WAIT TO CELEBRATE WITH YOU <span aria-hidden="true">✦</span>
          </p>
        </footer>
      </div>

      {/* Real champagne silk curtain layers */}
      <div className="wedding-schedule__curtains" aria-hidden="true">
        <img
          data-curtain-frame
          className="wedding-schedule__curtain-frame"
          src="/images/gallery/curtain-open-frame.png"
          alt=""
          draggable="false"
        />
        <img
          data-curtain-left
          className="wedding-schedule__curtain-panel wedding-schedule__curtain-panel--left"
          src="/images/gallery/curtain-closed-left.jpg"
          alt=""
          draggable="false"
        />
        <img
          data-curtain-right
          className="wedding-schedule__curtain-panel wedding-schedule__curtain-panel--right"
          src="/images/gallery/curtain-closed-right.jpg"
          alt=""
          draggable="false"
        />
      </div>
    </section>
  )
}

export default WeddingSchedule