import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  RoyalFiligreeDivider,
} from '../Ornaments/RoyalOrnaments.jsx'
import './ScratchSection.css'

const BRUSH_SIZE = 32
const REVEAL_THRESHOLD = 0.48
const SERIF = '"Playfair Display", Georgia, "Times New Roman", serif'

/* ==========================================================================
   Ornaments
   ========================================================================== */

/** Kalash finial + cusped Mughal arch crown for the apex of the jharokha. */
function JharokhaCrown() {
  return (
    <svg
      className="scratch-section__crown"
      viewBox="0 0 220 58"
      fill="none"
      aria-hidden="true"
    >
      {/* Kalash: tip, lotus bud, vase */}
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

      {/* Outer cusped arch */}
      <path
        d="M14 55C30 42 48 38 64 43C74 33 92 28 110 28C128 28 146 33 156 43C172 38 190 42 206 55"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />
      {/* Inner dotted arch */}
      <path
        d="M32 55C48 46 62 45 74 47C88 40 100 38 110 38C120 38 132 40 146 47C158 45 172 46 188 55"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2.5 3"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Cusp points */}
      <path d="M64 43L64 49" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M156 43L156 49" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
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
   Canvas foil
   ========================================================================== */

function drawArchPath(context, x, y, width, height, bottomRadius = 4) {
  const archRadius = width / 2
  context.beginPath()
  context.moveTo(x, y + archRadius)
  context.arc(x + archRadius, y + archRadius, archRadius, Math.PI, 0, false)
  context.lineTo(x + width, y + height - bottomRadius)
  context.quadraticCurveTo(x + width, y + height, x + width - bottomRadius, y + height)
  context.lineTo(x + bottomRadius, y + height)
  context.quadraticCurveTo(x, y + height, x, y + height - bottomRadius)
  context.closePath()
}

function drawDiamond(context, cx, cy, r) {
  context.beginPath()
  context.moveTo(cx, cy - r)
  context.lineTo(cx + r, cy)
  context.lineTo(cx, cy + r)
  context.lineTo(cx - r, cy)
  context.closePath()
}

function drawLotusMandala(context, cx, cy) {
  context.save()
  context.translate(cx, cy)

  // outer 12 ivory petals
  for (let i = 0; i < 12; i += 1) {
    context.save()
    context.rotate((i * Math.PI) / 6)
    context.beginPath()
    context.ellipse(0, -25, 4.3, 10.5, 0, 0, Math.PI * 2)
    context.fillStyle = 'rgba(255, 251, 244, 0.92)'
    context.fill()
    context.strokeStyle = 'rgba(166, 122, 58, 0.72)'
    context.lineWidth = 0.85
    context.stroke()
    context.restore()
  }

  // inner 8 champagne-gold petals
  for (let i = 0; i < 8; i += 1) {
    context.save()
    context.rotate((i * Math.PI) / 4 + Math.PI / 8)
    context.beginPath()
    context.ellipse(0, -13, 3.6, 8.2, 0, 0, Math.PI * 2)
    context.fillStyle = 'rgba(235, 198, 138, 0.85)'
    context.fill()
    context.strokeStyle = 'rgba(154, 108, 46, 0.8)'
    context.lineWidth = 0.85
    context.stroke()
    context.restore()
  }

  // pearl ring & antique gold centre jewel
  context.beginPath()
  context.arc(0, 0, 8.2, 0, Math.PI * 2)
  context.fillStyle = 'rgba(255, 250, 242, 0.94)'
  context.fill()
  context.strokeStyle = 'rgba(166, 122, 58, 0.72)'
  context.lineWidth = 0.8
  context.stroke()

  context.beginPath()
  context.arc(0, 0, 4.8, 0, Math.PI * 2)
  context.fillStyle = '#c9984c'
  context.fill()
  context.strokeStyle = 'rgba(130, 88, 34, 0.85)'
  context.lineWidth = 0.7
  context.stroke()

  context.restore()
}

// Engraved champagne-gold royal foil with jaali lattice, lotus mandala and prompt
function paintScratchCover(context, width, height) {
  context.globalCompositeOperation = 'source-over'

  // Base warm champagne-cream foil matching palace & royal car
  const foil = context.createLinearGradient(0, 0, width, height)
  foil.addColorStop(0, '#fcf4e6')
  foil.addColorStop(0.38, '#f7e5c8')
  foil.addColorStop(0.68, '#f9ecda')
  foil.addColorStop(1, '#ebd0a4')
  context.fillStyle = foil
  context.fillRect(0, 0, width, height)

  // Soft diagonal satin sheen
  const sheen = context.createLinearGradient(0, height * 0.1, width, height * 0.9)
  sheen.addColorStop(0, 'rgba(255, 252, 246, 0)')
  sheen.addColorStop(0.45, 'rgba(255, 252, 246, 0.36)')
  sheen.addColorStop(0.55, 'rgba(255, 252, 246, 0.1)')
  sheen.addColorStop(1, 'rgba(255, 252, 246, 0)')
  context.fillStyle = sheen
  context.fillRect(0, 0, width, height)

  // Jaali lattice clipped inside the arch
  context.save()
  drawArchPath(context, 16, 16, width - 32, height - 32, 3)
  context.clip()

  const step = 15
  context.strokeStyle = 'rgba(166, 122, 58, 0.2)'
  context.lineWidth = 0.7
  context.beginPath()
  for (let i = -height; i < width + height; i += step) {
    context.moveTo(i, 0)
    context.lineTo(i + height, height)
    context.moveTo(i, 0)
    context.lineTo(i - height, height)
  }
  context.stroke()

  context.fillStyle = 'rgba(255, 250, 242, 0.78)'
  for (let y = 0; y < height; y += step * 2) {
    for (let x = ((y / (step * 2)) % 2) * step; x < width; x += step * 2) {
      drawDiamond(context, x, y, 1.6)
      context.fill()
    }
  }
  context.restore()

  // Fine foil grain
  for (let index = 0; index < 200; index += 1) {
    context.fillStyle =
      index % 2 === 0 ? 'rgba(255, 250, 242, 0.32)' : 'rgba(166, 122, 58, 0.08)'
    context.fillRect(Math.random() * width, Math.random() * height, 1.2, 1.2)
  }

  // Triple engraved antique-gold & ivory arch borders
  context.save()
  context.strokeStyle = 'rgba(184, 136, 66, 0.56)'
  context.lineWidth = 1.1
  drawArchPath(context, 8, 8, width - 16, height - 16, 4)
  context.stroke()

  context.strokeStyle = 'rgba(255, 250, 240, 0.9)'
  context.lineWidth = 1
  drawArchPath(context, 12, 12, width - 24, height - 24, 3)
  context.stroke()

  context.setLineDash([1.6, 3.8])
  context.lineCap = 'round'
  context.strokeStyle = 'rgba(154, 108, 46, 0.52)'
  context.lineWidth = 1
  drawArchPath(context, 17, 17, width - 34, height - 34, 3)
  context.stroke()
  context.restore()

  // Gold crest diamonds
  const cx = width / 2
  context.fillStyle = '#d4a85d'
  context.strokeStyle = 'rgba(141, 99, 56, 0.68)'
  context.lineWidth = 0.7
  for (const dy of [30, height - 26]) {
    drawDiamond(context, cx, dy, 4.2)
    context.fill()
    context.stroke()
  }

  // Champagne-gold & ivory lotus mandala
  drawLotusMandala(context, cx, height * 0.37)

  // Soft ivory-champagne plaque behind the prompt
  const plaqueW = Math.min(width - 52, 154)
  const plaqueY = height * 0.64
  context.save()
  context.fillStyle = 'rgba(255, 250, 242, 0.92)'
  context.strokeStyle = 'rgba(176, 136, 78, 0.45)'
  context.lineWidth = 0.85
  context.beginPath()
  context.roundRect?.(cx - plaqueW / 2, plaqueY - 24, plaqueW, 48, 15)
  if (!context.roundRect) context.rect(cx - plaqueW / 2, plaqueY - 24, plaqueW, 48)
  context.fill()
  context.stroke()
  context.restore()

  // Prompt copy in deep antique bronze
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = '#5e3b24'
  context.font = `600 9.5px ${SERIF}`
  if ('letterSpacing' in context) context.letterSpacing = '2.4px'
  context.fillText('SCRATCH TO REVEAL', cx + 1, plaqueY - 8)
  if ('letterSpacing' in context) context.letterSpacing = '0px'

  context.fillStyle = '#5e3b24'
  context.font = `italic 13px ${SERIF}`
  context.fillText('a royal surprise awaits', cx, plaqueY + 10)
}

/* ==========================================================================
   Scratch window
   ========================================================================== */

function ScratchReveal({ src, alt = 'A wedding surprise' }) {
  const wrapperRef = useRef(null)
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const finishedRef = useRef(false)
  const scratchedRef = useRef(false)
  const lastPointRef = useRef(null)
  const lastCheckRef = useRef(0)
  const sizeRef = useRef({ width: 0, height: 0 })

  const [isRevealed, setIsRevealed] = useState(false)

  // Paint the foil, and keep it sharp on resize
  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    if (!wrapper || !canvas) return undefined

    const drawCover = (force = false) => {
      if (finishedRef.current) return

      const width = wrapper.clientWidth
      const height = wrapper.clientHeight
      if (!width || !height) return

      const unchanged =
        sizeRef.current.width === width && sizeRef.current.height === height
      if (unchanged && !force) return
      if (scratchedRef.current && !force) return // don't wipe progress mid-scratch

      sizeRef.current = { width, height }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      const context = canvas.getContext('2d', { willReadFrequently: true })
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintScratchCover(context, width, height)
    }

    drawCover(true)

    const observer = new ResizeObserver(() => drawCover())
    observer.observe(wrapper)

    // Repaint once Playfair Display is ready so the engraved text uses it
    let cancelled = false
    document.fonts?.ready?.then(() => {
      if (!cancelled && !scratchedRef.current) drawCover(true)
    })

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  const getPoint = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect()
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }

  const eraseLine = (from, to) => {
    const context = canvasRef.current.getContext('2d', { willReadFrequently: true })

    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = BRUSH_SIZE
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.setLineDash([])

    context.beginPath()
    context.moveTo(from.x, from.y)
    context.lineTo(to.x, to.y)
    context.stroke()
  }

  const getClearedRatio = () => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d', { willReadFrequently: true })
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)

    let samples = 0
    let transparent = 0

    for (let index = 3; index < data.length; index += 4 * 16) {
      samples += 1
      if (data[index] < 128) transparent += 1
    }

    return samples ? transparent / samples : 0
  }

  const revealImage = () => {
    if (finishedRef.current) return

    finishedRef.current = true
    drawingRef.current = false
    setIsRevealed(true)

    gsap.to(canvasRef.current, {
      autoAlpha: 0,
      duration: 1.25,
      ease: 'sine.inOut',
      onComplete: () => {
        if (canvasRef.current) canvasRef.current.style.display = 'none'
      },
    })
  }

  const handlePointerDown = (event) => {
    if (finishedRef.current) return
    event.preventDefault()

    drawingRef.current = true
    scratchedRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)

    const point = getPoint(event)
    lastPointRef.current = point
    eraseLine(point, { x: point.x + 0.01, y: point.y })
  }

  const handlePointerMove = (event) => {
    if (!drawingRef.current || finishedRef.current) return
    event.preventDefault()

    const point = getPoint(event)
    eraseLine(lastPointRef.current, point)
    lastPointRef.current = point

    const now = performance.now()
    if (now - lastCheckRef.current > 160) {
      lastCheckRef.current = now
      if (getClearedRatio() >= REVEAL_THRESHOLD) revealImage()
    }
  }

  const handlePointerUp = () => {
    if (!drawingRef.current) return
    drawingRef.current = false

    if (!finishedRef.current && getClearedRatio() >= REVEAL_THRESHOLD) {
      revealImage()
    }
  }

  // Keyboard users can reveal with Enter / Space
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      revealImage()
    }
  }

  return (
    <div
      className={`scratch-reveal-stage ${
        isRevealed ? 'scratch-reveal-stage--revealed' : ''
      }`}
      data-scratch-line="stage"
    >
      {/* Layered gold frame around the arch window */}
      <span className="scratch-reveal-stage__frame" aria-hidden="true" />
      <span className="scratch-reveal-stage__frame-inner" aria-hidden="true" />
      <span className="scratch-reveal-stage__gem scratch-reveal-stage__gem--left" aria-hidden="true" />
      <span className="scratch-reveal-stage__gem scratch-reveal-stage__gem--right" aria-hidden="true" />

      <div
        ref={wrapperRef}
        className={`scratch-reveal ${isRevealed ? 'scratch-reveal--revealed' : ''}`}
      >
        <img
          className="scratch-reveal__image"
          src={src}
          alt={alt}
          draggable="false"
          onError={(event) => {
            event.currentTarget.dataset.failed = 'true'
          }}
        />

        <canvas
          ref={canvasRef}
          className="scratch-reveal__foil"
          role="img"
          tabIndex={0}
          aria-label="Scratch the blush pink foil to reveal the image. Press Enter to reveal."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  )
}

/* ==========================================================================
   Section
   ========================================================================== */

function ScratchSection({ imageSrc, imageAlt }) {
  const sectionRef = useRef(null)

  // Slow, line-by-line reveal when the section enters view (matches WeddingStage)
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const lines = section.querySelectorAll('[data-scratch-line]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {})

    if (reduceMotion) {
      gsap.set(lines, { autoAlpha: 1, y: 0 })
      return () => ctx.revert()
    }

    gsap.set(lines, { autoAlpha: 0, y: 14 })

    let played = false
    const playReveal = () => {
      if (played) return
      played = true

      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.2 })
        lines.forEach((line, index) => {
          const isStage = line.dataset.scratchLine === 'stage'
          tl.to(
            line,
            {
              autoAlpha: 1,
              y: 0,
              duration: isStage ? 1.6 : 1.3,
              ease: 'power2.out',
            },
            index === 0 ? 0 : '>-0.75',
          )
        })
      })
    }

    if (!('IntersectionObserver' in window)) {
      playReveal()
      return () => ctx.revert()
    }

    const scrollContainer = section.closest('.invitation-page--opened') || null
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playReveal()
          observer.disconnect()
        }
      },
      { root: scrollContainer, threshold: 0.3 },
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
      className="card-page scratch-section"
      aria-label="Scratch to reveal"
    >
      <div className="scratch-section__palace">
        <JharokhaCrown />

        <div className="scratch-section__heading">
          <p className="scratch-section__eyebrow" data-scratch-line="eyebrow">
            <i aria-hidden="true" />
            A LITTLE SURPRISE
            <i aria-hidden="true" />
          </p>

          <h2 className="scratch-section__title" data-scratch-line="title">
            A moment to treasure
          </h2>

          <p className="scratch-section__description" data-scratch-line="description">
            Gently brush away the blush rose foil to unveil a cherished memory.
          </p>
        </div>

        <ScratchReveal src={imageSrc} alt={imageAlt} />

        <RoyalFiligreeDivider />

        <p className="scratch-section__footer">
          MADE WITH LOVE <span aria-hidden="true">✦</span>
        </p>
      </div>
    </section>
  )
}

export default ScratchSection