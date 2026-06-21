import { useRef, useEffect, useState } from 'react'
import { WEDDING_DATE, VENUE } from '../utils/constants'
import './ScratchCards.css'

/**
 * Composant carte à gratter individuelle
 */
const ScratchCard = ({ title, hiddenText, icon }) => {
  const canvasRef = useRef(null)
  const [isScratching, setIsScratching] = useState(false)
  const [scratchPercentage, setScratchPercentage] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    // Configurer la taille du canvas
    canvas.width = rect.width * 2 // Haute résolution
    canvas.height = rect.height * 2
    ctx.scale(2, 2)

    // Dessiner la couche à gratter (gris argenté)
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height)
    gradient.addColorStop(0, '#c0c0c0')
    gradient.addColorStop(0.5, '#d4d4d4')
    gradient.addColorStop(1, '#a8a8a8')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, rect.width, rect.height)

    // Ajouter texture
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
    for (let i = 0; i < 50; i++) {
      ctx.fillRect(
        Math.random() * rect.width,
        Math.random() * rect.height,
        Math.random() * 3,
        Math.random() * 3
      )
    }

    // Texte "Grattez ici"
    ctx.fillStyle = '#6e5a4d'
    ctx.font = 'bold 18px Montserrat, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Grattez ici', rect.width / 2, rect.height / 2)
    ctx.font = '14px Montserrat, sans-serif'
    ctx.fillText('↓', rect.width / 2, rect.height / 2 + 25)
  }, [])

  const scratch = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    let x, y

    if (e.type.includes('mouse')) {
      x = (e.clientX - rect.left) * 2
      y = (e.clientY - rect.top) * 2
    } else if (e.type.includes('touch')) {
      const touch = e.touches[0]
      x = (touch.clientX - rect.left) * 2
      y = (touch.clientY - rect.top) * 2
    }

    // Effacer en mode "destination-out"
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 40, 0, Math.PI * 2)
    ctx.fill()

    // Calculer le pourcentage gratté
    calculateScratchPercentage()
  }

  const calculateScratchPercentage = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const pixels = imageData.data

    let transparent = 0
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) transparent++
    }

    const percentage = (transparent / (pixels.length / 4)) * 100
    setScratchPercentage(percentage)

    // Si plus de 60% gratté, révéler complètement
    if (percentage > 60 && canvas.style.opacity !== '0') {
      setTimeout(() => {
        canvas.style.transition = 'opacity 0.5s ease'
        canvas.style.opacity = '0'
      }, 300)
    }
  }

  const handleMouseDown = () => setIsScratching(true)
  const handleMouseUp = () => setIsScratching(false)

  const handleMouseMove = (e) => {
    if (isScratching) scratch(e)
  }

  const handleTouchStart = () => setIsScratching(true)
  const handleTouchEnd = () => setIsScratching(false)

  const handleTouchMove = (e) => {
    e.preventDefault()
    if (isScratching) scratch(e)
  }

  return (
    <div className="scratch-card">
      <div className="scratch-card__title">{title}</div>
      <div className="scratch-card__icon">{icon}</div>

      <div className="scratch-card__container">
        {/* Contenu caché */}
        <div className="scratch-card__hidden">
          {hiddenText}
        </div>

        {/* Canvas à gratter */}
        <canvas
          ref={canvasRef}
          className="scratch-card__canvas"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
        />
      </div>
    </div>
  )
}

/**
 * Section avec les 3 cartes à gratter
 */
const ScratchCards = () => {
  return (
    <section className="scratch-cards-section">
      <div className="scratch-cards-section__content">
        <h2 className="scratch-cards-section__title">Découvrez les détails</h2>
        <p className="scratch-cards-section__subtitle">Grattez les cartes pour révéler la date, l'heure et le lieu</p>

        <div className="scratch-cards-grid">
          <ScratchCard
            title="La Date"
            hiddenText={WEDDING_DATE.display.full}
            icon="📅"
          />
          <ScratchCard
            title="L'Heure"
            hiddenText={WEDDING_DATE.display.time}
            icon="⏰"
          />
          <ScratchCard
            title="Le Lieu"
            hiddenText={VENUE.name}
            icon="📍"
          />
        </div>
      </div>
    </section>
  )
}

export default ScratchCards
