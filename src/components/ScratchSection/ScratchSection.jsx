import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  RoyalFiligreeDivider,
} from '../Ornaments/RoyalOrnaments.jsx'
import './ScratchSection.css'

const BRUSH_SIZE = 32
const REVEAL_THRESHOLD = 0.48
const SERIF = '"Playfair Display", Georgia, "Times New Roman", serif'
const SCRATCH_DISPLAY_FONT = '"Cinzel Decorative", "Playfair Display", Georgia, serif'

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

const VIEWBOX_W = 240
const VIEWBOX_H = 264
const CLIP_ID = 'scratch-cartouche-clip'

const CARTOUCHE_POINTS = [
  ['M', [120, 8]],
  ['C', [132, 26], [156, 23], [176, 44]],
  ['C', [204, 45], [225, 68], [214, 88]],
  ['C', [233, 108], [233, 156], [214, 176]],
  ['C', [225, 196], [204, 219], [176, 220]],
  ['C', [156, 241], [132, 238], [120, 256]],
  ['C', [108, 238], [84, 241], [64, 220]],
  ['C', [36, 219], [15, 196], [26, 176]],
  ['C', [7, 156], [7, 108], [26, 88]],
  ['C', [15, 68], [36, 45], [64, 44]],
  ['C', [84, 23], [108, 26], [120, 8]],
]

function buildCartoucheSvgPath(scaleX = 1, scaleY = 1) {
  const fmt = (n) => Number(n.toFixed(5))
  const segs = CARTOUCHE_POINTS.map(([cmd, ...pts]) => {
    const coords = pts.map(([x, y]) => `${fmt(x * scaleX)} ${fmt(y * scaleY)}`).join(', ')
    return `${cmd} ${coords}`
  })
  return `${segs.join(' ')} Z`
}

const CARTOUCHE_SVG_PATH = buildCartoucheSvgPath(1, 1)
const CARTOUCHE_CLIP_PATH = buildCartoucheSvgPath(1 / VIEWBOX_W, 1 / VIEWBOX_H)

function traceCartouchePath(context, width, height) {
  const sx = width / VIEWBOX_W
  const sy = height / VIEWBOX_H

  context.beginPath()
  for (const [cmd, ...pts] of CARTOUCHE_POINTS) {
    if (cmd === 'M') {
      context.moveTo(pts[0][0] * sx, pts[0][1] * sy)
    } else if (cmd === 'C') {
      context.bezierCurveTo(
        pts[0][0] * sx,
        pts[0][1] * sy,
        pts[1][0] * sx,
        pts[1][1] * sy,
        pts[2][0] * sx,
        pts[2][1] * sy,
      )
    }
  }
  context.closePath()
}

// Warm bronze #785237 scalloped cartouche with stylish SCRATCH typography
function paintScratchCover(context, width, height) {
  context.globalCompositeOperation = 'source-over'
  context.clearRect(0, 0, width, height)

  context.save()
  traceCartouchePath(context, width, height)
  context.clip()

  const cx = width / 2

  // Exact #785237 warm bronze background requested for the cartouche
  context.fillStyle = '#785237'
  context.fillRect(0, 0, width, height)

  // Soft warm ambient sheen across the matte surface
  const sheen = context.createLinearGradient(0, height * 0.08, width, height * 0.92)
  sheen.addColorStop(0, 'rgba(255, 240, 214, 0.06)')
  sheen.addColorStop(0.5, 'rgba(255, 240, 214, 0)')
  sheen.addColorStop(1, 'rgba(30, 14, 5, 0.14)')
  context.fillStyle = sheen
  context.fillRect(0, 0, width, height)

  // Fine matte handmade cardstock texture speckles
  for (let index = 0; index < 320; index += 1) {
    context.fillStyle =
      index % 2 === 0 ? 'rgba(255, 240, 214, 0.05)' : 'rgba(24, 10, 3, 0.08)'
    context.fillRect(Math.random() * width, Math.random() * height, 1.1, 1.1)
  }

  // Subtle inner recessed shadow around the cartouche bezel edge
  traceCartouchePath(context, width, height)
  context.strokeStyle = 'rgba(28, 13, 4, 0.42)'
  context.lineWidth = 7
  context.stroke()

  traceCartouchePath(context, width, height)
  context.strokeStyle = 'rgba(236, 217, 171, 0.24)'
  context.lineWidth = 1.1
  context.stroke()

  // Metallic champagne-gold gradient for engraved typography
  const goldTextGrad = context.createLinearGradient(
    cx - width * 0.3,
    height * 0.36,
    cx + width * 0.3,
    height * 0.62,
  )
  goldTextGrad.addColorStop(0, '#f4e0b4')
  goldTextGrad.addColorStop(0.35, '#d4aa62')
  goldTextGrad.addColorStop(0.55, '#fae9c2')
  goldTextGrad.addColorStop(0.85, '#c79950')
  goldTextGrad.addColorStop(1, '#edd59f')

  // Stylized decorative display font for "SCRATCH" only
  const scratchSize = Math.max(19, Math.round(width * 0.088))
  context.save()
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = goldTextGrad
  context.font = `700 ${scratchSize}px ${SCRATCH_DISPLAY_FONT}`
  context.shadowColor = 'rgba(22, 9, 3, 0.48)'
  context.shadowBlur = 2
  context.shadowOffsetY = 1
  if ('letterSpacing' in context) context.letterSpacing = '1.8px'
  context.fillText('SCRATCH', cx + 0.9, height * 0.445)
  context.restore()

  // Classic editorial serif for "TO REVEAL"
  const revealSize = Math.max(16, Math.round(width * 0.078))
  context.save()
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = goldTextGrad
  context.font = `500 ${revealSize}px ${SERIF}`
  context.shadowColor = 'rgba(22, 9, 3, 0.48)'
  context.shadowBlur = 2
  context.shadowOffsetY = 1
  if ('letterSpacing' in context) context.letterSpacing = '2.4px'
  context.fillText('TO REVEAL', cx + 1.2, height * 0.562)
  if ('letterSpacing' in context) context.letterSpacing = '0px'
  context.restore()

  context.restore()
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
  const initialOpaqueRef = useRef(0)

  const [isRevealed, setIsRevealed] = useState(false)

  const countOpaqueSamples = (context, canvas) => {
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
    let opaque = 0
    for (let index = 3; index < data.length; index += 4 * 16) {
      if (data[index] >= 128) opaque += 1
    }
    return opaque
  }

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
      initialOpaqueRef.current = countOpaqueSamples(context, canvas)
    }

    drawCover(true)

    const observer = new ResizeObserver(() => drawCover())
    observer.observe(wrapper)

    // Ensure Cinzel Decorative & Playfair Display load before final canvas paint
    const abortController = new AbortController()
    const repaintFonts = () => {
      if (!abortController.signal.aborted && !scratchedRef.current) drawCover(true)
    }

    document.fonts?.load?.('700 24px "Cinzel Decorative"').then(repaintFonts).catch(() => {})
    document.fonts?.ready?.then(repaintFonts)

    return () => {
      abortController.abort()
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
    const initialOpaque = initialOpaqueRef.current
    if (!initialOpaque) return 0

    const remainingOpaque = countOpaqueSamples(context, canvas)
    return Math.max(0, (initialOpaque - remainingOpaque) / initialOpaque)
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
          aria-label="Scratch the golden foil to reveal the image. Press Enter to reveal."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        />
      </div>

      {/* Sculpted 3D metallic gold rim & clip mask for the Mughal scalloped cartouche */}
      <svg
        className="scratch-reveal-stage__bevel"
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={CLIP_ID} clipPathUnits="objectBoundingBox">
            <path d={CARTOUCHE_CLIP_PATH} />
          </clipPath>
          <linearGradient id="scratchBevelGold" x1="10%" y1="6%" x2="90%" y2="94%">
            <stop offset="0%" stopColor="#f6e4b8" />
            <stop offset="24%" stopColor="#b58640" />
            <stop offset="48%" stopColor="#fcf0cf" />
            <stop offset="72%" stopColor="#94672b" />
            <stop offset="100%" stopColor="#e8c987" />
          </linearGradient>
          <linearGradient id="scratchBevelHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff9e8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#ecd091" stopOpacity="0.35" />
            <stop offset="78%" stopColor="#fff6db" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#d7ac63" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Outer antique bronze edge */}
        <path
          d={CARTOUCHE_SVG_PATH}
          fill="none"
          stroke="#754c1f"
          strokeWidth="6.4"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
        />
        {/* Main sculpted gold bezel */}
        <path
          d={CARTOUCHE_SVG_PATH}
          fill="none"
          stroke="url(#scratchBevelGold)"
          strokeWidth="4.6"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
        />
        {/* Specular ridge along the bevel crown */}
        <path
          d={CARTOUCHE_SVG_PATH}
          fill="none"
          stroke="url(#scratchBevelHighlight)"
          strokeWidth="1.4"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
        />
      </svg>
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
            Gently brush away the golden foil to unveil a cherished memory.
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