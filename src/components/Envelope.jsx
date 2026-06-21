import { useState } from 'react'
import { TEXTS, COUPLE, WEDDING_DATE, VENUE } from '../utils/constants'
import { Monogram, SmallRose, Heart } from './SVGElements'
import './Envelope.css'

/**
 * Composant Enveloppe avec sceau bordeaux et monogramme LN
 */
const Envelope = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false)

  const handleClick = () => {
    if (isOpening) return
    setIsOpening(true)

    setTimeout(() => {
      onOpen()
    }, 2500)
  }

  return (
    <div className="envelope-screen">
      <h2 className="envelope-title">{TEXTS.envelope.title}</h2>

      <div
        className={`envelope ${isOpening ? 'envelope--opening' : ''}`}
        onClick={handleClick}
      >
        {/* Corps de l'enveloppe */}
        <div className="envelope__body"></div>

        {/* Rabat qui s'ouvre */}
        <div className="envelope__flap"></div>

        {/* Carte qui sort avec aperçu */}
        <div className="envelope__card">
          <div className="envelope__card-content">
            <div className="envelope__card-ornament-top">
              <SmallRose size={16} />
            </div>
            <h3 className="envelope__card-names">{COUPLE.combined}</h3>
            <div className="envelope__card-divider">
              <Heart size={12} />
            </div>
            <p className="envelope__card-date">{WEDDING_DATE.display.full}</p>
            <p className="envelope__card-venue">{VENUE.name}</p>
            <div className="envelope__card-ornament-bottom">
              <SmallRose size={14} />
            </div>
          </div>
        </div>

        {/* Sceau bordeaux avec monogramme */}
        <div className="envelope__seal">
          <svg width="70" height="70" viewBox="0 0 70 70">
            {/* Cercle bordeaux */}
            <circle cx="35" cy="35" r="32" fill="#3b0918" />
            <circle cx="35" cy="35" r="30" fill="none" stroke="#b89a5a" strokeWidth="1" opacity="0.6" />
            {/* Monogramme LN */}
            <g transform="translate(17.5, 17.5)">
              <Monogram size={35} color="#b89a5a" />
            </g>
          </svg>
        </div>
      </div>

      <p className="envelope-hint">{TEXTS.envelope.hint}</p>
    </div>
  )
}

export default Envelope
