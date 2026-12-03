import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './PhotoGallery.css'
import { galleryConfig } from '../../data/galleryConfig'

const AUTOPLAY_MS = 3200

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
  const photos = Array.isArray(galleryConfig.photos)
    ? galleryConfig.photos.filter((photo) => photo?.src)
    : []

  const sectionRef = useRef(null)
  const thumbsRef = useRef(null)
  const touchStartX = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [viewerHost, setViewerHost] = useState(null)

  const activePhoto = photos[activeIndex]
  const pad = (value) => String(value).padStart(2, '0')

  const nextPhoto = () => {
    if (photos.length > 1) {
      setActiveIndex((current) => (current + 1) % photos.length)
    }
  }

  const previousPhoto = () => {
    if (photos.length > 1) {
      setActiveIndex((current) => (current - 1 + photos.length) % photos.length)
    }
  }

  const openViewer = () => {
    // Portal into the phone viewport so the viewer is not clipped by gallery,
    // scroll-container, or transformed ancestors.
    const phoneScreen = sectionRef.current?.closest('.phone-screen')
    setViewerHost(phoneScreen || document.body)
    setIsViewerOpen(true)
  }

  const closeViewer = () => {
    setIsViewerOpen(false)
    setViewerHost(null)
    touchStartX.current = null
  }

  // Entrance: header, arch and thumbnails settle in one after another.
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
        const tl = gsap.timeline({ delay: 0.15 })
        lines.forEach((line, index) => {
          tl.to(
            line,
            { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power2.out' },
            index === 0 ? 0 : '>-0.8',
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
      { root, threshold: 0.2 },
    )
    observer.observe(section)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  // Rotate the featured image; restarts after every manual change, pauses in the viewer.
  useEffect(() => {
    if (photos.length <= 1 || isViewerOpen) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % photos.length)
    }, AUTOPLAY_MS)

    return () => window.clearTimeout(timer)
  }, [photos.length, isViewerOpen, activeIndex])

  // Keep the active thumbnail centred without scrolling the page itself.
  useEffect(() => {
    const strip = thumbsRef.current
    const thumb = strip?.children[activeIndex]
    if (!strip || !thumb) return

    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [activeIndex])

  // Keyboard controls.
  useEffect(() => {
    if (!isViewerOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer()
      if (event.key === 'ArrowRight') nextPhoto()
      if (event.key === 'ArrowLeft') previousPhoto()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isViewerOpen, photos.length])

  // Stop the underlying phone page from scrolling while the viewer is open.
  useEffect(() => {
    if (!isViewerOpen || !viewerHost || viewerHost === document.body) return undefined

    const previousOverflow = viewerHost.style.overflow
    viewerHost.style.overflow = 'hidden'

    return () => {
      viewerHost.style.overflow = previousOverflow
    }
  }, [isViewerOpen, viewerHost])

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

  if (!photos.length) {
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
        {/* Gold frame with jewelled corners */}
        <span className="photo-gallery__viewer-frame" aria-hidden="true">
          <i /><i /><i /><i />
        </span>

        <div className="photo-gallery__viewer-top">
          <span className="photo-gallery__viewer-counter">
            {pad(activeIndex + 1)}
            <span> ✦ </span>
            {pad(photos.length)}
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

        {photos.length > 1 && (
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
          {photos.map((photo, index) => (
            <button
              key={`${photo.id || photo.src}-${index}`}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => setActiveIndex(index)}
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
      <div className="photo-gallery__inner">
        <header className="photo-gallery__header">
          <div data-gallery-line="crown">
            <JharokhaCrown />
          </div>

          <span className="photo-gallery__eyebrow" data-gallery-line="eyebrow">
            <i aria-hidden="true" />
            {galleryConfig.eyebrow || 'OUR MEMORIES'}
            <i aria-hidden="true" />
          </span>

          <h2 className="photo-gallery__title" data-gallery-line="title">
            {galleryConfig.title || 'Our Story'}
          </h2>

          <p className="photo-gallery__intro" data-gallery-line="intro">
            {galleryConfig.description ||
              'A collection of moments that mean everything.'}
          </p>
        </header>

        <div className="photo-gallery__stage">
          {/* Jharokha arch window */}
          <div className="photo-gallery__arch" data-gallery-line="arch">
            <span className="photo-gallery__arch-frame" aria-hidden="true" />
            <span className="photo-gallery__arch-inlay" aria-hidden="true" />
            <span className="photo-gallery__gem photo-gallery__gem--left" aria-hidden="true" />
            <span className="photo-gallery__gem photo-gallery__gem--right" aria-hidden="true" />

            <button
              className="photo-gallery__featured"
              type="button"
              onClick={openViewer}
              aria-label="Open photo gallery full screen"
            >
              {photos.map((photo, index) => (
                <div
                  className={`photo-gallery__slide ${
                    index === activeIndex ? 'is-active' : ''
                  }`}
                  key={`${photo.id || photo.src}-${index}`}
                  aria-hidden={index !== activeIndex}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt || photo.caption || 'Wedding photograph'}
                    loading={index === activeIndex ? 'eager' : 'lazy'}
                  />
                </div>
              ))}

              <div className="photo-gallery__image-overlay" />

              <div className="photo-gallery__featured-label">
                <span className="photo-gallery__label-line" />
                <span>OUR MOMENTS</span>
                <span className="photo-gallery__label-line" />
              </div>

              <div className="photo-gallery__expand">
                <span>View our memories</span>
                <span className="photo-gallery__expand-icon" aria-hidden="true">✦</span>
              </div>
            </button>
          </div>

          {/* Caption with prev / next */}
          <div className="photo-gallery__caption-area" data-gallery-line="caption">
            {photos.length > 1 ? (
              <button
                type="button"
                className="photo-gallery__nav"
                onClick={previousPhoto}
                aria-label="Previous photo"
              >
                ‹
              </button>
            ) : (
              <span />
            )}

            <div className="photo-gallery__caption-text" aria-live="polite">
              <p className="photo-gallery__caption">
                {activePhoto?.caption || 'A moment to treasure'}
              </p>
              {activePhoto?.date && (
                <span className="photo-gallery__date">{activePhoto.date}</span>
              )}
              <span className="photo-gallery__counter" aria-hidden="true">
                {pad(activeIndex + 1)}
                <i />
                {pad(photos.length)}
              </span>
            </div>

            {photos.length > 1 ? (
              <button
                type="button"
                className="photo-gallery__nav"
                onClick={nextPhoto}
                aria-label="Next photo"
              >
                ›
              </button>
            ) : (
              <span />
            )}
          </div>

          {/* Arched thumbnails */}
          {photos.length > 1 && (
            <div
              ref={thumbsRef}
              className="photo-gallery__thumbs"
              aria-label="Choose featured photo"
              data-gallery-line="thumbs"
            >
              {photos.map((photo, index) => (
                <button
                  key={`${photo.id || photo.src}-${index}`}
                  className={`photo-gallery__thumb ${
                    index === activeIndex ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-pressed={index === activeIndex}
                  type="button"
                >
                  <img src={photo.src} alt="" loading="lazy" draggable="false" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="photo-gallery__divider">
          <RoyalFiligreeDivider />
        </div>

        <footer className="photo-gallery__footer">
          <span>A LITTLE COLLECTION OF FOREVER</span>
          <i aria-hidden="true">✦</i>
        </footer>
      </div>

      {viewer && viewerHost && createPortal(viewer, viewerHost)}
    </section>
  )
}

export default PhotoGallery