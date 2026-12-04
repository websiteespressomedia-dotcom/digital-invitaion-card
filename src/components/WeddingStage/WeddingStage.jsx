import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './WeddingStage.css'

const DEFAULT_STAGE_IMAGE = encodeURI(
  '/images/gallery/Hero_section.png',
)

const FLORAL_CLIPART_IMAGE = encodeURI(
  '/images/gallery/flower_clipart.png',
)

const MONTH_NAMES = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
]

function getFirstName(person, fallback) {
  if (!person) return fallback
  if (typeof person === 'string') return person.trim().split(/\s+/)[0] || fallback
  return person.first || person.last || fallback
}

function parseWeddingDate(dateValue) {
  if (typeof dateValue === 'string') {
    const isoMatch = dateValue.match(/^(\d{4})-(\d{2})-(\d{2})/)
    if (isoMatch) {
      const year = isoMatch[1]
      const monthIndex = Number(isoMatch[2]) - 1
      const day = String(Number(isoMatch[3]))
      return {
        month: MONTH_NAMES[monthIndex] || 'DECEMBER',
        day,
        year,
      }
    }
  }

  const parsed = new Date(dateValue)
  if (!Number.isNaN(parsed.getTime())) {
    return {
      month: MONTH_NAMES[parsed.getMonth()],
      day: String(parsed.getDate()),
      year: String(parsed.getFullYear()),
    }
  }

  return { month: 'DECEMBER', day: '31', year: '2026' }
}

function FiligreeOrnament() {
  return (
    <svg
      className="wedding-stage__ornament-svg"
      viewBox="0 0 260 36"
      fill="none"
      aria-hidden="true"
    >
      <line x1="6" y1="18" x2="86" y2="18" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
      <line x1="174" y1="18" x2="254" y2="18" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />

      <path
        d="M130 5C133.5 10.5 136.5 13.5 141 18C136.5 22.5 133.5 25.5 130 31C126.5 25.5 123.5 22.5 119 18C123.5 13.5 126.5 10.5 130 5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="130" cy="18" r="2.2" fill="currentColor" />

      <path
        d="M119 18C112 10 102 8 97 13C94 16 97 20 101 18C104 16 103 12 100 13"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M119 18C112 26 102 28 97 23C94 20 97 16 101 18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M95 18C90 14 85 14 82 18C85 22 90 22 95 18Z"
        fill="currentColor"
        fillOpacity="0.5"
      />

      <path
        d="M141 18C148 10 158 8 163 13C166 16 163 20 159 18C156 16 157 12 160 13"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M141 18C148 26 158 28 163 23C166 20 163 16 159 18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M165 18C170 14 175 14 178 18C175 22 170 22 165 18Z"
        fill="currentColor"
        fillOpacity="0.5"
      />

      <circle cx="130" cy="2.5" r="1.3" fill="currentColor" />
      <circle cx="130" cy="33.5" r="1.3" fill="currentColor" />
    </svg>
  )
}

function WeddingStage({
  bride,
  groom,
  weddingDate,
  imageSrc = DEFAULT_STAGE_IMAGE,
  imageAlt = 'Bride and groom standing beneath an elegant draped wedding arch',
}) {
  const sectionRef = useRef(null)
  const snapStateRef = useRef({
    snapped: false,
    isSnapping: false,
    absorbUntil: 0,
    lastWheelAt: 0,
    lastScrollTop: 0,
    tween: null,
    settleTimer: null,
  })

  const brideFirst = getFirstName(bride, 'Aishwariya')
  const groomFirst = getFirstName(groom, 'Salman')
  const { month, day, year } = parseWeddingDate(weddingDate)

  // Slow-motion line-by-line reveal when the stage enters view.
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    let played = false
    const ctx = gsap.context(() => {})

    const lines = section.querySelectorAll('[data-stage-line]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      gsap.set(lines, { autoAlpha: 1, y: 0 })
      return () => ctx.revert()
    }

    gsap.set(lines, { autoAlpha: 0, y: 16 })

    const playReveal = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.25 })

        lines.forEach((line, index) => {
          const kind = line.dataset.stageLine
          const duration = kind === 'name' ? 1.85 : 1.45
          tl.to(
            line,
            {
              autoAlpha: 1,
              y: 0,
              duration,
              ease: 'power2.out',
            },
            index === 0 ? 0 : '>-0.7',
          )
        })
      })
    }

    const scrollContainer = section.closest('.invitation-page--opened') || null

    if (!('IntersectionObserver' in window)) {
      playReveal()
      return () => ctx.revert()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playReveal()
          observer.disconnect()
        }
      },
      {
        root: scrollContainer,
        threshold: 0.35,
      },
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  // Stick cleanly to full display on arrival, then allow normal scrolling onward.
  useEffect(() => {
    const section = sectionRef.current
    const scrollContainer = section?.closest('.invitation-page--opened')

    if (!section || !scrollContainer) {
      return undefined
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = snapStateRef.current
    state.snapped = false
    state.isSnapping = false
    state.absorbUntil = 0
    state.lastWheelAt = 0
    state.lastScrollTop = scrollContainer.scrollTop

    const getStageMetrics = () => {
      const containerRect = scrollContainer.getBoundingClientRect()
      const sectionRect = section.getBoundingClientRect()
      const stageTop = scrollContainer.scrollTop + (sectionRect.top - containerRect.top)
      const stageHeight = sectionRect.height || scrollContainer.clientHeight
      return { stageTop, stageHeight }
    }

    const restoreContainerScrollStyles = () => {
      scrollContainer.style.scrollSnapType = ''
      scrollContainer.style.scrollBehavior = ''
    }

    const snapToStage = (targetTop) => {
      state.snapped = true
      state.tween?.kill()

      if (reduceMotion) {
        scrollContainer.style.scrollBehavior = 'auto'
        scrollContainer.scrollTop = targetTop
        restoreContainerScrollStyles()
        return
      }

      state.isSnapping = true
      state.absorbUntil = performance.now() + 950

      // Temporarily bypass CSS proximity snap/smooth scroll so GSAP lands cleanly at 0px.
      scrollContainer.style.scrollSnapType = 'none'
      scrollContainer.style.scrollBehavior = 'auto'

      state.tween = gsap.to(scrollContainer, {
        scrollTop: targetTop,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          state.isSnapping = false
          state.tween = null
          restoreContainerScrollStyles()
        },
        onInterrupt: () => {
          state.isSnapping = false
          state.tween = null
          restoreContainerScrollStyles()
        },
      })
    }

    const handleWheel = (event) => {
      const now = performance.now()
      const isInertiaTail = now - state.lastWheelAt < 130
      state.lastWheelAt = now

      if (state.isSnapping || (now < state.absorbUntil && isInertiaTail)) {
        if (event.cancelable) event.preventDefault()
        return
      }

      // If the user pauses and makes a fresh wheel gesture after landing, release immediately.
      state.absorbUntil = 0

      // Catch fast downward wheel entries from Envelope before they overshoot WeddingStage.
      if (!state.snapped && event.deltaY > 0) {
        const { stageTop, stageHeight } = getStageMetrics()
        const currentTop = scrollContainer.scrollTop
        if (currentTop < stageTop - 4 && currentTop + event.deltaY >= stageTop - stageHeight * 0.85) {
          if (event.cancelable) event.preventDefault()
          snapToStage(stageTop)
        }
      }
    }

    const handleTouchMove = (event) => {
      if (state.isSnapping) {
        if (event.cancelable) event.preventDefault()
      }
    }

    const handleTouchStart = () => {
      // A brand new touch lets the user scroll freely once the snap glide has finished.
      if (!state.isSnapping) {
        state.absorbUntil = 0
      }
    }

    const handleScroll = () => {
      if (state.isSnapping) return

      const { stageTop, stageHeight } = getStageMetrics()
      const currentTop = scrollContainer.scrollTop
      const prevTop = state.lastScrollTop
      state.lastScrollTop = currentTop

      if (state.settleTimer) {
        window.clearTimeout(state.settleTimer)
        state.settleTimer = null
      }

      // Reset once completely outside WeddingStage so returning later fits cleanly again.
      if (currentTop <= stageTop - stageHeight * 0.88 || currentTop >= stageTop + stageHeight * 0.88) {
        state.snapped = false
        return
      }

      // Catch downward scroll crossing into WeddingStage from Envelope.
      if (!state.snapped && prevTop <= stageTop && currentTop >= stageTop - stageHeight * 0.72) {
        snapToStage(stageTop)
        return
      }

      // Catch upward scroll returning to WeddingStage from CountDown.
      if (!state.snapped && prevTop >= stageTop && currentTop <= stageTop + stageHeight * 0.72) {
        snapToStage(stageTop)
        return
      }

      // If user pauses partway before snapping while WeddingStage covers most of the viewport, settle to fit.
      if (!state.snapped && Math.abs(currentTop - stageTop) > 4 && Math.abs(currentTop - stageTop) < stageHeight * 0.45) {
        state.settleTimer = window.setTimeout(() => {
          const latest = getStageMetrics()
          const diff = Math.abs(scrollContainer.scrollTop - latest.stageTop)
          if (!state.snapped && !state.isSnapping && diff > 4 && diff < latest.stageHeight * 0.45) {
            snapToStage(latest.stageTop)
          }
        }, 140)
      }
    }

    scrollContainer.addEventListener('wheel', handleWheel, { passive: false })
    scrollContainer.addEventListener('touchstart', handleTouchStart, { passive: true })
    scrollContainer.addEventListener('touchmove', handleTouchMove, { passive: false })
    scrollContainer.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      if (state.settleTimer) {
        window.clearTimeout(state.settleTimer)
      }
      state.tween?.kill()
      restoreContainerScrollStyles()
      scrollContainer.removeEventListener('wheel', handleWheel)
      scrollContainer.removeEventListener('touchstart', handleTouchStart)
      scrollContainer.removeEventListener('touchmove', handleTouchMove)
      scrollContainer.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="wedding-stage"
      aria-label="Wedding announcement stage"
    >
      <div className="wedding-stage__frame">
        <svg
          className="wedding-stage__ext wedding-stage__ext--top"
          viewBox="0 1 941 4"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <image href={imageSrc} x="0" y="0" width="941" height="1672" />
        </svg>

        <img
          className="wedding-stage__image"
          src={imageSrc}
          alt={imageAlt}
          draggable="false"
        />

        <div className="wedding-stage__satin-floor" aria-hidden="true" />

        <div className="wedding-stage__content">
          <p className="wedding-stage__eyebrow" aria-label="We're getting married">
            <span data-stage-line="eyebrow-1" className="wedding-stage__eyebrow-line">
              WE&rsquo;RE GETTING
            </span>
            <span data-stage-line="eyebrow-2" className="wedding-stage__eyebrow-line">
              MARRIED
            </span>
          </p>

          <h2 className="wedding-stage__names" aria-label={`${brideFirst} and ${groomFirst}`}>
            <span data-stage-line="name" className="wedding-stage__name-line">
              {brideFirst}
            </span>
            <span data-stage-line="amp" className="wedding-stage__amp-line" aria-hidden="true">
              <i />
              <b>&amp;</b>
              <i />
            </span>
            <span data-stage-line="name" className="wedding-stage__name-line">
              {groomFirst}
            </span>
          </h2>

          <div data-stage-line="ornament" className="wedding-stage__ornament">
            <FiligreeOrnament />
          </div>

          <div
            data-stage-line="date"
            className="wedding-stage__date"
            aria-label={`${month} ${day}, ${year}`}
          >
            <span className="wedding-stage__date-side">{month}</span>
            <span className="wedding-stage__date-day">{day}</span>
            <span className="wedding-stage__date-side">{year}</span>
          </div>
        </div>

        <div className="wedding-stage__floral" aria-hidden="true">
          <div data-stage-line="floral" className="wedding-stage__floral-anim">
            <img
              className="wedding-stage__floral-img"
              src={FLORAL_CLIPART_IMAGE}
              alt=""
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default WeddingStage
