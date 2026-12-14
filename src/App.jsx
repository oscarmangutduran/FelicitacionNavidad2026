import { useEffect, useRef, useState } from 'react'
import Snowfall from './components/Snowfall'
import Envelope from './components/Envelope'
import VideoInvitation from './components/VideoInvitation'
import './App.css'

const DEFAULT_MESSAGE =
  'Desde Oscar Mangut Dev os deseamos felices fiestas y un próspero año 2027. Que este año se cumplan todos vuestros deseos.'

function getInitialData() {
  const params = new URLSearchParams(window.location.search)
  return {
    recipient: params.get('para') ?? '',
    sender: params.get('de') ?? 'Oscar Mangut Dev',
    message: params.get('mensaje') || DEFAULT_MESSAGE,
  }
}

export default function App() {
  const [stage, setStage] = useState('closed') // 'closed' | 'opening' | 'open'
  const [cardData] = useState(getInitialData)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (stage !== 'closed') return
    setStage('opening')
    timerRef.current = setTimeout(() => {
      setStage('open')
    }, 900)
  }

  const handleCloseEnvelope = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setStage('closed')
  }

  return (
    <main className="page-shell">
      <Snowfall />

      {/* Main stage: Closed envelope -> opens into the video */}
      <section className="invitation-stage" aria-label="Felicitación navideña interactiva">
        {stage !== 'open' ? (
          <Envelope stage={stage} onOpen={handleOpen} />
        ) : (
          <VideoInvitation
            recipient={cardData.recipient}
            sender={cardData.sender}
            message={cardData.message}
            onCloseEnvelope={handleCloseEnvelope}
          />
        )}
      </section>
    </main>
  )
}
