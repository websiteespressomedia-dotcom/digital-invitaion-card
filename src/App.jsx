import { useEffect, useRef, useState } from 'react'
import DesktopBackdrop from './components/DesktopBackdrop/DesktopBackdrop.jsx'
import VideoIntro from './components/VideoIntro/VideoIntro.jsx'
// import Envelope from './components/Envelope/Envelope.jsx'
import WeddingStage from './components/WeddingStage/WeddingStage.jsx'
import CountDown from './components/CountDown/CountDown.jsx'
import AddToCalendar from "./components/AddToCalendar/AddToCalendar";
import ScratchSection from './components/ScratchSection/ScratchSection.jsx'
import PhotoGallery from './components/PhotoGallery/PhotoGallery.jsx'
import Location from './components/Location/Location.jsx'
import WeddingSchedule from './components/WeddingSchedule/WeddingSchedule.jsx'
import DressCode from './components/DressCode/DressCode.jsx'
import Transportation from './components/Transportation/Transportation.jsx'
import WhereToStay from './components/WhereToStay/WhereToStay.jsx'
import WeddingGift from "./components/WeddingGift/WeddingGift";
import RSVPForm from "./components/RSVPForm/RSVPForm.jsx";
import ClosingSection from "./components/ClosingSection/ClosingSection.jsx";

import { invitationConfig } from './data/invitationConfig.js'
import './App.css'

const SHOW_VIDEO_INTRO = false // Set to true before deploying to show VideoIntro

function App() {
  const [invitationOpened, setInvitationOpened] = useState(!SHOW_VIDEO_INTRO)
  const [introDismissed, setIntroDismissed] = useState(!SHOW_VIDEO_INTRO)
  const [musicControlVisible, setMusicControlVisible] = useState(!SHOW_VIDEO_INTRO)
  const [musicStarted, setMusicStarted] = useState(false)
  const [isMusicMuted, setIsMusicMuted] = useState(false)
  const [musicError, setMusicError] = useState(false)

  const musicRef = useRef(null)
  const fadeFrameRef = useRef(null)
  const musicStartAttemptedRef = useRef(false)

  const runMusicFadeIn = (targetVolume = 0.35) => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current)
      fadeFrameRef.current = null
    }

    const fadeStartedAt = performance.now()
    const fadeIn = (now) => {
      const audio = musicRef.current
      if (!audio || audio.paused) {
        fadeFrameRef.current = null
        return
      }

      const progress = Math.min((now - fadeStartedAt) / 1600, 1)
      audio.volume = targetVolume * progress

      if (progress < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(fadeIn)
      } else {
        fadeFrameRef.current = null
      }
    }

    fadeFrameRef.current = window.requestAnimationFrame(fadeIn)
  }

  // Prime audio quietly on the intro tap so browsers keep unmuted playback
  // unlocked across the 9s video without clashing with video audio.
  const unlockBackgroundMusic = () => {
    const audio = musicRef.current
    if (!audio || musicStartAttemptedRef.current) return

    audio.volume = 0
    const canSilenceByVolume = audio.volume === 0
    audio.muted = !canSilenceByVolume

    const prime = audio.play()
    if (prime && typeof prime.catch === 'function') {
      prime.catch(() => {})
    }
  }

  // The audio element stays mounted for the whole invitation, so scrolling
  // between sections never restarts the soundtrack.
  const startBackgroundMusic = () => {
    const audio = musicRef.current
    setMusicControlVisible(true)

    if (!audio || musicStartAttemptedRef.current) return

    musicStartAttemptedRef.current = true
    audio.muted = false
    audio.volume = 0

    // If already primed and playing from the tap gesture, unmute and fade in
    // without calling play() again outside the user-activation window.
    if (!audio.paused) {
      try {
        if (audio.readyState >= 1) {
          audio.currentTime = 0
        }
      } catch {
        // Ignore seek errors while metadata is still settling.
      }
      setMusicStarted(true)
      setIsMusicMuted(false)
      setMusicError(false)
      runMusicFadeIn(0.35)
      return
    }

    // Fallback when audio wasn't primed yet (e.g. still loading at tap time).
    const playRequest = audio.play()

    if (playRequest && typeof playRequest.then === 'function') {
      playRequest
        .then(() => {
          setMusicStarted(true)
          setIsMusicMuted(false)
          setMusicError(false)
          runMusicFadeIn(0.35)
        })
        .catch((error) => {
          console.warn('Background music could not start:', error)
          musicStartAttemptedRef.current = false
          setMusicStarted(false)
          setMusicError(true)
        })
    } else {
      audio.volume = 0.35
      setMusicStarted(true)
      setMusicError(false)
    }
  }

  const toggleBackgroundMusic = () => {
    const audio = musicRef.current
    if (!audio) return

    setMusicControlVisible(true)

    // If the first attempt was blocked or the file was still loading,
    // the visible control gives the guest another direct play gesture.
    if (audio.paused) {
      audio.muted = false
      audio.volume = 0.35

      audio.play()
        .then(() => {
          setMusicStarted(true)
          setIsMusicMuted(false)
          setMusicError(false)
          musicStartAttemptedRef.current = true
        })
        .catch((error) => {
          console.warn('Background music could not start:', error)
          setMusicError(true)
        })

      return
    }

    if (audio.muted || !musicStarted || audio.volume === 0) {
      audio.muted = false
      if (audio.volume === 0) audio.volume = 0.35
      setMusicStarted(true)
      setIsMusicMuted(false)
      setMusicError(false)
      musicStartAttemptedRef.current = true
      return
    }

    audio.muted = true
    setIsMusicMuted(true)
  }

  useEffect(() => {
    const audio = musicRef.current
    return () => {
      if (fadeFrameRef.current !== null) {
        window.cancelAnimationFrame(fadeFrameRef.current)
      }
      if (audio) {
        audio.pause()
      }
    }
  }, [])

  return (
    <main className="experience-stage">
      <DesktopBackdrop />

      <div className="desktop-caption" aria-hidden="true">
        <span className="desktop-caption__rule" />
        <span className="desktop-caption__text">AN INVITATION TO CELEBRATE</span>
        <span className="desktop-caption__ornament">✦</span>
        <span className="desktop-caption__text">MADE WITH LOVE</span>
        <span className="desktop-caption__rule" />
      </div>

      <div className="phone-shell" aria-label="Mobile invitation preview">
        <div className="phone-screen">
          <audio
            ref={musicRef}
            src="/music/background-music1.mp3"
            loop
            preload="auto"
            onError={() => setMusicError(true)}
            aria-hidden="true"
          />

          <div className="phone-status" aria-hidden="true">
            <span>9:41</span>
          </div>

          {SHOW_VIDEO_INTRO && !introDismissed && (
            <VideoIntro
              bride={invitationConfig.bride}
              groom={invitationConfig.groom}
              onStart={unlockBackgroundMusic}
              onComplete={() => {
                setInvitationOpened(true)
                startBackgroundMusic()
              }}
              onDismiss={() => setIntroDismissed(true)}
            />
          )}

          <div className={`invitation-page ${invitationOpened ? 'invitation-page--opened' : ''}`}>
            <header className="page-heading">
              <span className="page-heading__eyebrow">A SPECIAL DELIVERY</span>
              <p className="page-heading__title">An invitation awaits</p>
            </header>

            {/* Change section order here whenever you want to rearrange the invitation. */}
            {/* <Envelope
              onOpen={startBackgroundMusic}
              groom={invitationConfig.groom}
              bride={invitationConfig.bride}
              weddingYear={invitationConfig.weddingYearLabel}
              onComplete={() => setInvitationOpened(true)}
            /> */}

            {invitationOpened && (
              <>
                <div className="hero-countdown-band">
                  <div className="hero-countdown-band__stage">
                    <svg
                      className="hero-countdown-band__ext-top"
                      viewBox="0 0 362 1.5"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <image
                        href="/images/gallery/Main_page.png"
                        x="0"
                        y="0"
                        width="362"
                        height="1059"
                      />
                    </svg>

                    <img
                      className="hero-countdown-band__bg"
                      src="/images/gallery/Main_page.png"
                      alt="Bride and groom beneath a draped wedding arch"
                      draggable="false"
                    />

                    <div className="hero-countdown-band__overlay">
                      <WeddingStage
                        bride={invitationConfig.bride}
                        groom={invitationConfig.groom}
                        weddingDate={invitationConfig.weddingDate}
                      />
                      <CountDown targetDate={invitationConfig.weddingDate} />
                    </div>
                  </div>
                </div>
                {/* <AddToCalendar />   */}
                <ScratchSection
                  imageSrc={invitationConfig.scratchImageUrl}
                  imageAlt="A special wedding memory"
                />
                <PhotoGallery />
                <Location
                  venueName="Hawa Mahal"
                  city="Jaipur, Rajasthan"
                />
                <WeddingSchedule />
                <DressCode />
                <Transportation />
                <WhereToStay />
                {/* <WeddingGift /> */}
                <RSVPForm />
                <ClosingSection
                  brideName="Salman Khan"
                  groomName="Aishwariya Rai"
                  weddingDate="20 May 2027"
                />
              </>
            )}

            <footer className="page-footer">
              MADE WITH LOVE <span aria-hidden="true">✦</span>
            </footer>
          </div>

          {musicControlVisible && (
            <button
              type="button"
              className={`music-toggle ${isMusicMuted || !musicStarted ? 'is-muted' : 'is-playing'}`}
              onClick={toggleBackgroundMusic}
              aria-label={
                isMusicMuted || !musicStarted
                  ? 'Play or unmute background music'
                  : 'Mute background music'
              }
              aria-pressed={musicStarted && !isMusicMuted}
              title={
                musicError
                  ? 'Music could not load. Check public/music/background-music1.mp3.'
                  : isMusicMuted
                    ? 'Unmute background music'
                    : 'Mute background music'
              }
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 9.5V14.5H8L13 18V6L8 9.5H4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {isMusicMuted || !musicStarted ? (
                  <path
                    d="M17 9L21 15M21 9L17 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <>
                    <path
                      d="M16 9C17.7 10.7 17.7 13.3 16 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18.5 6.5C21.8 9.8 21.8 14.2 18.5 17.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            </button>
          )}

          <div className="phone-home-indicator" aria-hidden="true" />
        </div>
      </div>
    </main>
  )
}

export default App