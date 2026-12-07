import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './PhotoGallery.css'
import { galleryConfig } from '../../data/galleryConfig'
import { invitationConfig } from '../../data/invitationConfig'

const MAX_COLLAGE_CARDS = 4
// Progress anchors for the 4 scroll steps inside the sticky gallery runway
const STEP_ANCHORS = [0.06, 0.35, 0.62, 0.9]
const STEP_THRESHOLDS = [0.22, 0.48, 0.74]

/* ==========================================================================
   Ornaments (same language as ScratchSection / WeddingStage)
   ========================================================================== */

/** Kalash finial + cusped Mughal arch crown. */
function JharokhaCrown() {
  return (
    <svg
      className="photo-gallery__crown"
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

/* ==========================================================================
   Gallery
   ========================================================================== */

function PhotoGallery() {
  const rawPhotos = Array.isArray(galleryConfig.photos)
    ? galleryConfig.photos.filter((photo) => photo?.src)
    : []
  const collagePhotos = rawPhotos.slice(0, MAX_COLLAGE_CARDS)

  const sectionRef = useRef(null)
  const touchStartX = useRef(null)
  const frameIdRef = useRef(null)
  const leavingTimerRef = useRef(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [leavingIndex, setLeavingIndex] = useState(null)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [viewerHost, setViewerHost] = useState(null)

  const totalCards = collagePhotos.length
  const activePhoto = collagePhotos[activeIndex] || rawPhotos[activeIndex]
  const groomFirst = invitationConfig.groom?.first || 'Salman'
  const brideFirst = invitationConfig.bride?.first || 'Aishwariya'
  const pad = (value) => String(value).padStart(2, '0')

  const updateLead = (nextIndex) => {
    setActiveIndex((current) => {
      if (current === nextIndex) return current
      setLeavingIndex(current)
      window.clearTimeout(leavingTimerRef.current)
      leavingTimerRef.current = window.setTimeout(() => {
        setLeavingIndex(null)
      }, 1300)
      return nextIndex
    })
  }

  // Smoothly scroll the parent phone container to the step matching targetIndex
  const scrollToCard = (targetIndex) => {
    if (totalCards <= 1) return
    const wrapped = (targetIndex + totalCards) % totalCards
    const section = sectionRef.current
    const scrollRoot = section?.closest('.invitation-page--opened')
    if (!section || !scrollRoot) {
      updateLead(wrapped)
      return
    }

    const travel = section.offsetHeight - scrollRoot.clientHeight
    if (travel <= 10) {
      updateLead(wrapped)
      return
    }

    const anchor = STEP_ANCHORS[wrapped] ?? wrapped / Math.max(1, totalCards - 1)
    const targetTop = section.offsetTop + travel * anchor
    scrollRoot.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  const nextPhoto = () => scrollToCard(activeIndex + 1)
  const previousPhoto = () => scrollToCard(activeIndex - 1)
  const navRef = useRef({ nextPhoto, previousPhoto, closeViewer: null })

  const openViewer = () => {
    const phoneScreen = sectionRef.current?.closest('.phone-screen')
    setViewerHost(phoneScreen || document.body)
    setIsViewerOpen(true)
  }

  const closeViewer = () => {
    setIsViewerOpen(false)
    setViewerHost(null)
    touchStartX.current = null
  }

  useEffect(() => {
    navRef.current = { nextPhoto, previousPhoto, closeViewer }
  })

  // Entrance: header, collage and signature settle in cleanly.
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const lines = section.querySelectorAll('[data-gallery-line]')
    if (!lines.length) return undefined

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
        const tl = gsap.timeline({ delay: 0.12 })
        lines.forEach((line, index) => {
          tl.to(
            line,
            { autoAlpha: 1, y: 0, duration: 1.05, ease: 'power2.out' },
            index === 0 ? 0 : '>-0.75',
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
      { root, threshold: 0.02 },
    )
    observer.observe(section)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  // Drive card rank rotation from vertical scroll progress inside the phone viewport.
  useEffect(() => {
    if (totalCards <= 1) return undefined

    const section = sectionRef.current
    const scrollRoot = section?.closest('.invitation-page--opened') || window

    const syncFromScroll = () => {
      frameIdRef.current = null
      if (!section) return

      const rootRect =
        scrollRoot === window
          ? { top: 0, height: window.innerHeight }
          : scrollRoot.getBoundingClientRect()
      const sectionRect = section.getBoundingClientRect()
      const travel = sectionRect.height - rootRect.height
      if (travel <= 10) return

      const raw = (rootRect.top - sectionRect.top) / travel
      const progress = Math.max(0, Math.min(1, raw))

      let nextStep = 0
      for (let i = 0; i < STEP_THRESHOLDS.length; i += 1) {
        if (progress >= STEP_THRESHOLDS[i]) nextStep = i + 1
      }
      nextStep = Math.min(nextStep, totalCards - 1)
      updateLead(nextStep)
    }

    const handleScroll = () => {
      if (frameIdRef.current === null) {
        frameIdRef.current = window.requestAnimationFrame(syncFromScroll)
      }
    }

    syncFromScroll()
    scrollRoot.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      scrollRoot.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current)
        frameIdRef.current = null
      }
      window.clearTimeout(leavingTimerRef.current)
    }
  }, [totalCards])

  // Keyboard controls inside fullscreen viewer.
  useEffect(() => {
    if (!isViewerOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') navRef.current.closeViewer()
      if (event.key === 'ArrowRight') navRef.current.nextPhoto()
      if (event.key === 'ArrowLeft') navRef.current.previousPhoto()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isViewerOpen])

  // Pause underlying phone scroll while fullscreen viewer is open.
  useEffect(() => {
    if (!isViewerOpen) return undefined
    const hostEl = sectionRef.current?.closest('.phone-screen')
    if (!hostEl) return undefined

    const previousOverflow = hostEl.style.overflow
    hostEl.style.overflow = 'hidden'

    return () => {
      hostEl.style.overflow = previousOverflow
    }
  }, [isViewerOpen])

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const distance = endX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(distance) < 45) return
    if (distance < 0) nextPhoto()
    else previousPhoto()
  }

  if (!collagePhotos.length) {
    return (
      <section className="photo-gallery" aria-label="Wedding photo gallery">
        <div className="photo-gallery__empty">Add photos to galleryConfig.js</div>
      </section>
    )
  }

  const viewer = isViewerOpen && activePhoto ? (
    <div
      className="photo-gallery__viewer"
      role="dialog"
      aria-modal="true"
      aria-label="Full screen wedding gallery"
      onClick={closeViewer}
    >
      <div
        className="photo-gallery__viewer-shell"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="photo-gallery__viewer-frame" aria-hidden="true">
          <i /><i /><i /><i />
        </span>

        <div className="photo-gallery__viewer-top">
          <span className="photo-gallery__viewer-counter">
            {pad(activeIndex + 1)}
            <span> ✦ </span>
            {pad(totalCards)}
          </span>

          <button
            className="photo-gallery__viewer-close"
            onClick={closeViewer}
            type="button"
            aria-label="Close gallery"
          >
            ×
          </button>
        </div>

        <div
          className="photo-gallery__viewer-image"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            key={activePhoto.src}
            src={activePhoto.src}
            alt={activePhoto.alt || activePhoto.caption || 'Wedding photograph'}
            draggable="false"
          />
        </div>

        {totalCards > 1 && (
          <div className="photo-gallery__viewer-controls">
            <button type="button" onClick={previousPhoto} aria-label="Previous photo">
              ‹
            </button>
            <button type="button" onClick={nextPhoto} aria-label="Next photo">
              ›
            </button>
          </div>
        )}

        <div className="photo-gallery__viewer-caption">
          <p>{activePhoto.caption || 'A moment to treasure'}</p>
          {activePhoto.date && <span>{activePhoto.date}</span>}
        </div>

        <div className="photo-gallery__viewer-dots">
          {collagePhotos.map((photo, index) => (
            <button
              key={`${photo.id || photo.src}-${index}`}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to photo ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  ) : null

  return (
    <section
      ref={sectionRef}
      className="photo-gallery"
      aria-label="Wedding photo gallery"
    >
      <div className="photo-gallery__sticky">
        <div className="photo-gallery__inner">
          <header className="photo-gallery__header">
            <div data-gallery-line="crown">
              <JharokhaCrown />
            </div>

            <span className="photo-gallery__eyebrow" data-gallery-line="eyebrow">
              <i aria-hidden="true" />
              {galleryConfig.eyebrow || 'A FEW MOMENTS TO TREASURE'}
              <i aria-hidden="true" />
            </span>

            <h2 className="photo-gallery__title" data-gallery-line="title">
              {galleryConfig.title || 'Our Moments'}
            </h2>
          </header>

          {/* 4-Card Interactive Collage Stage:
              Rank 0 (front) = Full-color couture arch cutout portrait with diamond crest
              Ranks 1, 2, 3 (back) = Warm silver-monochrome museum-mounted frames */}
          <div className="photo-gallery__collage-wrap" data-gallery-line="stage">
            <div className="photo-gallery__collage">
              {collagePhotos.map((photo, index) => {
                const rank = (index - activeIndex + totalCards) % totalCards
                const isFront = rank === 0
                const isLeaving = index === leavingIndex && !isFront

                return (
                  <button
                    key={photo.id || `${photo.src}-${index}`}
                    type="button"
                    data-rank={rank}
                    className={`photo-gallery__card ${isFront ? 'is-front' : 'is-bw'} ${
                      isLeaving ? 'is-leaving' : ''
                    }`}
                    onClick={() => {
                      if (isFront) openViewer()
                      else scrollToCard(index)
                    }}
                    aria-label={
                      isFront
                        ? `View photo ${index + 1} full screen`
                        : `Bring photo ${index + 1} forward`
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt || photo.caption || 'Wedding memory'}
                      draggable="false"
                    />
                    {isFront && (
                      <>
                        <span className="photo-gallery__card-crest" aria-hidden="true">✦</span>
                        <span className="photo-gallery__card-expand" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <path
                              d="M10 2.5H13.5V6M6 13.5H2.5V10M13.5 2.5L9.5 6.5M2.5 13.5L6.5 9.5"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="photo-gallery__bottom" data-gallery-line="controls">
            {/* Couple script signature flanked by hairline rules */}
            <div className="photo-gallery__signature" aria-hidden="true">
              <i className="photo-gallery__sig-rule" />
              <span className="photo-gallery__sig-name">{groomFirst}</span>
              <span className="photo-gallery__sig-heart">♥</span>
              <span className="photo-gallery__sig-name">{brideFirst}</span>
              <i className="photo-gallery__sig-rule" />
            </div>

            {/* Active memory caption, step controls & scroll cue */}
            <div className="photo-gallery__controls-area">
              {totalCards > 1 ? (
                <button
                  type="button"
                  className="photo-gallery__nav"
                  onClick={previousPhoto}
                  aria-label="Previous memory"
                >
                  ‹
                </button>
              ) : (
                <span />
              )}

              <div className="photo-gallery__meta" aria-live="polite">
                <p className="photo-gallery__caption">
                  {activePhoto?.caption || 'A moment to treasure'}
                </p>
                <div className="photo-gallery__progress-row">
                  <span className="photo-gallery__counter" aria-hidden="true">
                    {pad(activeIndex + 1)}
                    <i />
                    {pad(totalCards)}
                  </span>
                  <span className="photo-gallery__scroll-hint">
                    Scroll to explore
                  </span>
                </div>
              </div>

              {totalCards > 1 ? (
                <button
                  type="button"
                  className="photo-gallery__nav"
                  onClick={nextPhoto}
                  aria-label="Next memory"
                >
                  ›
                </button>
              ) : (
                <span />
              )}
            </div>

            <div className="photo-gallery__divider">
              <RoyalFiligreeDivider />
            </div>
          </div>
        </div>
      </div>

      {viewer && viewerHost && createPortal(viewer, viewerHost)}
    </section>
  )
}

export default PhotoGallery