import { useEffect, useRef, useState } from 'react'
import Snowfall from './components/Snowfall'
import Envelope from './components/Envelope'
import VideoReveal from './components/VideoReveal'
import YouTubePlayer from './components/YouTubePlayer'
import './App.css'

export default function App() {
  const [stage, setStage] = useState('closed') // 'closed' | 'opening' | 'open'
  const [soundEnabled, setSoundEnabled] = useState(true)
  const timerRef = useRef(null)
  const ytRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (stage !== 'closed') return
    ytRef.current?.play()
    setStage('opening')
    timerRef.current = setTimeout(() => {
      setStage('open')
    }, 900)
  }

  const handleCloseEnvelope = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    ytRef.current?.pauseAndReset()
    setStage('closed')
  }

  return (
    <main className="page-shell">
      <Snowfall />
      <YouTubePlayer ref={ytRef} muted={!soundEnabled} />

      {/* Minimal top sound toggle */}
      <header className="top-bar">
        <button
          type="button"
          className="icon-pill"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
        >
          {soundEnabled ? '♪ Sonido' : '✕ Silencio'}
        </button>
      </header>

      {/* Main stage: Closed envelope -> opens into the uploaded video */}
      <section className="invitation-stage" aria-label="Felicitación navideña interactiva">
        {stage !== 'open' ? (
          <Envelope stage={stage} onOpen={handleOpen} />
        ) : (
          <VideoReveal onCloseEnvelope={handleCloseEnvelope} />
        )}
      </section>
    </main>
  )
}
