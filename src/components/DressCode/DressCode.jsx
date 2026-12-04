import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import DressCouple from './DressCouple.jsx'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import { dressCodes as defaultCodes } from '../../data/dressCodeConfig.js'
import './DressCode.css'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

const COUPLE_IMAGES = {
  mehndi: '/images/gallery/mehndi.png',
  haldi: '/images/gallery/haldi.png',
  wedding: '/images/gallery/wedding.png',
}

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="dresscode__crown"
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

function OutfitColumn({ heading, items = [] }) {
  if (!items.length) return null

  return (
    <div className="dress-look__column">
      <span className="dress-look__who">{heading}</span>

      {items.map(([label, value]) => (
        <p className="dress-look__item" key={label}>
          <span className="dress-look__label">{label.toUpperCase()}</span>
          <span className="dress-look__value">{value}</span>
        </p>
      ))}
    </div>
  )
}

function DressLook({ code, index }) {
  return (
    <article
      className="dress-look"
      data-dress-group
      aria-label={`${code.label} dress code`}
    >
      {/* Quiet numeral between two thin gold lines */}
      <div data-dress-line className="dress-look__numeral" aria-hidden="true">
        <i />
        <b>{ROMAN[index] || String(index + 1)}</b>
        <i />
      </div>

      {code.title && (
        <p data-dress-line className="dress-look__theme">
          {code.title.toUpperCase()}
        </p>
      )}

      <h3 data-dress-line className="dress-look__name">
        {code.label}
      </h3>

      {code.note && (
        <p data-dress-line className="dress-look__note">
          {code.note}
        </p>
      )}

      {/* The couple wears this function's outfit: him on the left, her on the right. */}
      <div data-dress-line className="dress-look__couple">
        {code.imageSrc || COUPLE_IMAGES[code.look || code.id] ? (
          <img
            className="dress-look__couple-img"
            src={code.imageSrc || COUPLE_IMAGES[code.look || code.id]}
            alt={`Couple dressed for ${code.label}`}
            draggable="false"
          />
        ) : (
          <DressCouple look={code.look || code.id} />
        )}
      </div>

      <div data-dress-line className="dress-look__columns">
        <OutfitColumn heading="FOR HIM" items={code.men} />
        <OutfitColumn heading="FOR HER" items={code.women} />
      </div>
    </article>
  )
}

function DressCode({
  codes = defaultCodes,
  heading = 'The Dress Code',
  subtitle = 'A thoughtful look for every celebration.',
}) {
  const sectionRef = useRef(null)

  // Header and each celebration reveal line by line as they scroll into view.
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    const root =
      section.closest('.invitation-page--opened') ||
      section.closest('.invitation-page') ||
      null

    const groups = section.querySelectorAll('[data-dress-group]')
    const observers = []
    const contexts = []

    groups.forEach((group) => {
      const lines = group.querySelectorAll('[data-dress-line]')
      gsap.set(lines, { autoAlpha: 0, y: 14 })

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          observer.disconnect()

          const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.1 })
            lines.forEach((line, i) => {
              tl.to(
                line,
                { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' },
                i === 0 ? 0 : '>-0.75',
              )
            })
          })
          contexts.push(ctx)
        },
        { root, threshold: 0.2 },
      )

      observer.observe(group)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
      contexts.forEach((ctx) => ctx.revert())
      gsap.set(section.querySelectorAll('[data-dress-line]'), { clearProps: 'all' })
    }
  }, [codes])

  if (!codes?.length) return null

  return (
    <section
      ref={sectionRef}
      className="card-page dresscode"
      aria-labelledby="dresscode-title"
    >
      <div className="dresscode__content">
        <header data-dress-group className="dresscode__header">
          <div data-dress-line className="dresscode__crest">
            <JharokhaCrown />
          </div>

          <p data-dress-line className="dresscode__eyebrow">
            <i aria-hidden="true" />
            WHAT TO WEAR
            <i aria-hidden="true" />
          </p>

          <h2 data-dress-line id="dresscode-title" className="dresscode__title">
            {heading}
          </h2>

          <p data-dress-line className="dresscode__intro">
            {subtitle}
          </p>
        </header>

        <div className="dresscode__looks">
          {codes.map((code, index) => (
            <div className="dresscode__entry" key={code.id || `${code.label}-${index}`}>
              {index > 0 && <span className="dresscode__between" aria-hidden="true" />}
              <DressLook code={code} index={index} />
            </div>
          ))}
        </div>

        <footer data-dress-group className="dresscode__footer">
          <div data-dress-line className="dresscode__divider" aria-hidden="true">
            <RoyalFiligreeDivider />
          </div>
          <p data-dress-line>
            DRESS UP · CELEBRATE · MAKE MEMORIES <span aria-hidden="true">✦</span>
          </p>
        </footer>
      </div>
    </section>
  )
}

export default DressCode