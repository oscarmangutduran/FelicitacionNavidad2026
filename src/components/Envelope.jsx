import WaxSeal from './WaxSeal'

/**
 * Interactive 3D envelope that opens when the user taps the wax seal,
 * sliding out the invitation card before expanding into the video animation.
 * stage: 'closed' | 'opening' | 'open'
 */
export default function Envelope({ stage, onOpen }) {
  const isFlapOpen = stage === 'opening' || stage === 'open'

  return (
    <div className={`envelope-stage envelope-stage--${stage}`}>
      <div
        className={`envelope ${isFlapOpen ? 'envelope--flap-open' : ''} ${
          stage === 'open' ? 'envelope--fading' : ''
        }`}
      >
        {/* Envelope back & inner gold-botanical liner */}
        <div className="envelope__back">
          <div className="envelope__liner" aria-hidden="true" />
        </div>

        {/* Golden preview card sliding out during opening */}
        <div className="envelope__card-slot" aria-hidden="true">
          <div className="envelope__card-preview">
            <div className="envelope__card-preview-inner">
              <span>NAVIDAD 2026</span>
              <strong>Felices Fiestas</strong>
            </div>
          </div>
        </div>

        {/* Left, right and bottom pocket flaps */}
        <div className="envelope__pocket" aria-hidden="true">
          <div className="envelope__flap-left" />
          <div className="envelope__flap-right" />
          <div className="envelope__flap-bottom" />
          <div className="envelope__address-plate">
            <span>INVITACIÓN ESPECIAL</span>
          </div>
        </div>

        {/* Top 3D animated flap */}
        <div className="envelope__flap-top" aria-hidden="true">
          <div className="envelope__flap-top-front" />
          <div className="envelope__flap-top-back" />
        </div>

        {/* Crimson wax seal */}
        <div className="envelope__seal-wrap">
          <WaxSeal broken={isFlapOpen} onClick={stage === 'closed' ? onOpen : undefined} />
        </div>
      </div>

      <p className={`envelope-hint ${stage !== 'closed' ? 'envelope-hint--hidden' : ''}`}>
        Toca el sello de lacre para abrir tu felicitación
      </p>
    </div>
  )
}
