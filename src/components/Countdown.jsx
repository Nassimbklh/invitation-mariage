import { useState, useEffect } from 'react'
import { WEDDING_DATE } from '../utils/constants'
import './Countdown.css'

/**
 * Composant Countdown - Compte à rebours en temps réel
 * Met à jour chaque seconde jusqu'à la date du mariage
 *
 * @param {Object} props
 * @param {boolean} props.lightMode - Mode clair (texte blanc) si true
 * @param {string} props.className - Classes CSS additionnelles
 */
const Countdown = ({ lightMode = false, className = '' }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
  })

  useEffect(() => {
    const targetDate = new Date(WEDDING_DATE.iso)

    const updateCountdown = () => {
      const now = new Date()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          expired: false,
        })
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          expired: true,
        })
      }
    }

    // Mise à jour immédiate
    updateCountdown()

    // Mise à jour chaque seconde
    const interval = setInterval(updateCountdown, 1000)

    // Cleanup
    return () => clearInterval(interval)
  }, [])

  if (timeLeft.expired) {
    return (
      <div className={`countdown ${lightMode ? 'countdown--light' : ''} ${className}`}>
        <p className="countdown__message">Le jour J est arrivé !</p>
      </div>
    )
  }

  return (
    <div className={`countdown ${lightMode ? 'countdown--light' : ''} ${className}`}>
      <div className="countdown__item">
        <span className="countdown__number">{timeLeft.days}</span>
        <span className="countdown__label">jour{timeLeft.days > 1 ? 's' : ''}</span>
      </div>

      <span className="countdown__separator">·</span>

      <div className="countdown__item">
        <span className="countdown__number">{timeLeft.hours}</span>
        <span className="countdown__label">heure{timeLeft.hours > 1 ? 's' : ''}</span>
      </div>

      <span className="countdown__separator">·</span>

      <div className="countdown__item">
        <span className="countdown__number">{timeLeft.minutes}</span>
        <span className="countdown__label">minute{timeLeft.minutes > 1 ? 's' : ''}</span>
      </div>

      <span className="countdown__separator">·</span>

      <div className="countdown__item">
        <span className="countdown__number">{timeLeft.seconds}</span>
        <span className="countdown__label">seconde{timeLeft.seconds > 1 ? 's' : ''}</span>
      </div>
    </div>
  )
}

export default Countdown
