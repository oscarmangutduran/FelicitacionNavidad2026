import { useRef, useState } from 'react'
import navidadVideo from '../video/video.mp4'
import './VideoInvitation.css'

/**
 * Plays src/video/video.mp4 inside a 9:16 mobile frame when the envelope opens,
 * then reveals the luxury translucent greeting card when the video finishes.
 */
export default function VideoInvitation({
  recipient,
  sender,
  message,
  onCloseEnvelope,
}) {
  const videoRef = useRef(null)
  const [ended, setEnded] = useState(false)

  const handleReplay = () => {
    setEnded(false)
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <div className="vid-wrapper">
      <div className="vid-frame">
        <video
          ref={videoRef}
          className={`vid-player ${ended ? 'is-blurred' : ''}`}
          src={navidadVideo}
          autoPlay
          playsInline
          onEnded={() => setEnded(true)}
        />

        <div className="vid-vignette" aria-hidden="true" />

        {/* Luxury translucent greeting card revealed when video ends */}
        <div className={`vid-card ${ended ? 'is-visible' : ''}`}>
          <div className="vid-card__border">
            <span className="vid-kicker">NAVIDAD 2026</span>
            <h1 className="vid-script-title">Felices Fiestas</h1>
            <p className="vid-subtitle">y un próspero Año Nuevo 2027</p>

            <div className="vid-divider" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            {recipient && (
              <p className="vid-recipient">
                Para <strong>{recipient}</strong>,
              </p>
            )}

            <p className="vid-message">{message}</p>

            <p className="vid-sender">{sender}</p>

            <div className="vid-actions">
              <button type="button" className="vid-btn vid-btn--primary" onClick={handleReplay}>
                ↺ Volver a ver
              </button>
              <button type="button" className="vid-btn" onClick={onCloseEnvelope}>
                ✉ Cerrar sobre
              </button>
            </div>
          </div>
        </div>
      </div>

      {!ended && (
        <div className="vid-footer">
          <button type="button" className="ctrl-btn" onClick={() => setEnded(true)}>
            Ver felicitación
          </button>
          <button type="button" className="ctrl-btn" onClick={onCloseEnvelope}>
            ✉ Cerrar sobre
          </button>
        </div>
      )}
    </div>
  )
}
