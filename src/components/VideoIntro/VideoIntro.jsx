import { useEffect, useRef, useState } from 'react'
import './VideoIntro.css'

const DEFAULT_VIDEO_SRC = '/videos/main.mp4#t=0.001'

function getFirstName(person, fallback) {
  if (!person) return fallback
  if (typeof person === 'string') return person.trim().split(/\s+/)[0] || fallback
  return person.first || person.last || fallback
}

function VideoIntro({
  bride,
  groom,
  src = DEFAULT_VIDEO_SRC,
  onStart,
  onComplete,
  onDismiss,
}) {
  const [status, setStatus] = useState('idle') // 'idle' | 'playing' | 'fading'
  const videoRef = useRef(null)
  const startedRef = useRef(false)
  const endedRef = useRef(false)
  const fadeTimerRef = useRef(null)

  const brideFirst = getFirstName(bride, 'Aishwariya')
  const groomFirst = getFirstName(groom, 'Salman')

  const onStartRef = useRef(onStart)
  const onCompleteRef = useRef(onComplete)
  const onDismissRef = useRef(onDismiss)

  useEffect(() => {
    onStartRef.current = onStart
    onCompleteRef.current = onComplete
    onDismissRef.current = onDismiss
  }, [onStart, onComplete, onDismiss])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    // Ensure first frame is ready on load without autoplay.
    video.pause()

    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current)
      }
    }
  }, [])

  const finishIntro = () => {
    if (endedRef.current) return
    endedRef.current = true

    setStatus('fading')
    onCompleteRef.current?.()

    fadeTimerRef.current = window.setTimeout(() => {
      onDismissRef.current?.()
    }, 800)
  }

  const handleStart = () => {
    if (startedRef.current) return
    startedRef.current = true

    setStatus('playing')
    onStartRef.current?.()

    const video = videoRef.current
    if (!video) {
      finishIntro()
      return
    }

    video.currentTime = 0
    video.muted = false

    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback if a browser blocks unmuted playback despite the tap gesture.
        video.muted = true
        video.play().catch(() => {
          finishIntro()
        })
      })
    }
  }

  // Block any touch-scroll, wheel, pause, or context-menu actions while active.
  const absorbInteraction = (event) => {
    if (event.cancelable) {
      event.preventDefault()
    }
    event.stopPropagation()
  }

  return (
    <section
      className={`video-intro video-intro--${status}`}
      aria-label="Wedding invitation video intro"
      onWheel={absorbInteraction}
      onTouchMove={absorbInteraction}
      onContextMenu={absorbInteraction}
    >
      <video
        ref={videoRef}
        className="video-intro__video"
        src={src}
        preload="auto"
        playsInline
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        onEnded={finishIntro}
        onError={finishIntro}
        aria-hidden="true"
      />

      <button
        type="button"
        className="video-intro__trigger"
        onClick={handleStart}
        tabIndex={status === 'idle' ? 0 : -1}
        aria-disabled={status !== 'idle'}
        aria-label={
          status === 'idle'
            ? `Wedding invitation for ${brideFirst} and ${groomFirst}. Tap anywhere to open.`
            : 'Wedding invitation playing'
        }
      >
        <span className="video-intro__names-wrap" aria-hidden="true">
          <span className="video-intro__eyebrow">
            <i />
            <span>THE WEDDING OF</span>
            <i />
          </span>

          <span className="video-intro__names">
            <span className="video-intro__name">{brideFirst}</span>
            <span className="video-intro__amp">
              <i />
              <b>&amp;</b>
              <i />
            </span>
            <span className="video-intro__name">{groomFirst}</span>
          </span>
        </span>

        <span className="video-intro__hint" aria-hidden="true">
          TAP ANYWHERE TO OPEN
        </span>
      </button>
    </section>
  )
}

export default VideoIntro
