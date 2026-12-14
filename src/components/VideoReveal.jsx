import { useRef } from 'react'

/**
 * Displays the 9:16 holiday video revealed when the envelope opens.
 * Video audio is muted so the YouTube carol plays cleanly without overlap.
 */
export default function VideoReveal({ onCloseEnvelope }) {
  const videoRef = useRef(null)

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <div className="video-reveal">
      <div className="video-reveal__frame">
        <video
          ref={videoRef}
          className="video-reveal__player"
          src="/video/navidad.mp4"
          autoPlay
          playsInline
          loop
          muted
        />
      </div>

      <div className="video-reveal__controls">
        <button type="button" className="ctrl-btn ctrl-btn--primary" onClick={handleReplay}>
          ↺ Repetir
        </button>
        <button type="button" className="ctrl-btn" onClick={onCloseEnvelope}>
          ✉ Cerrar sobre
        </button>
      </div>
    </div>
  )
}
