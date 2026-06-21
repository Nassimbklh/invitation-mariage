import { useState, useEffect } from 'react'
import { WEDDING_DATE } from '../utils/constants'
import { Flourish, DecorativeLine } from './SVGElements'
import './SaveTheDate.css'

/**
 * Section Save the Date avec compte à rebours et ornements SVG
 */
const SaveTheDate = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const weddingDate = new Date(WEDDING_DATE.iso)
      const now = new Date()
      const difference = weddingDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="save-the-date">
      <div className="save-the-date__content">
        <Flourish className="save-the-date__flourish" width={100} />

        <h2 className="save-the-date__title">Save the Date</h2>
        <p className="save-the-date__subtitle">{WEDDING_DATE.display.month} {WEDDING_DATE.display.year}</p>

        <DecorativeLine className="save-the-date__line" width={60} />

        <div className="countdown">
          <div className="countdown__item">
            <span className="countdown__value">{timeLeft.days}</span>
            <span className="countdown__label">Jours</span>
          </div>
          <div className="countdown__separator">·</div>
          <div className="countdown__item">
            <span className="countdown__value">{timeLeft.hours}</span>
            <span className="countdown__label">Heures</span>
          </div>
          <div className="countdown__separator">·</div>
          <div className="countdown__item">
            <span className="countdown__value">{timeLeft.minutes}</span>
            <span className="countdown__label">Min</span>
          </div>
          <div className="countdown__separator">·</div>
          <div className="countdown__item">
            <span className="countdown__value">{timeLeft.seconds}</span>
            <span className="countdown__label">Sec</span>
          </div>
        </div>

        <Flourish className="save-the-date__flourish-bottom" width={100} />
      </div>
    </section>
  )
}

export default SaveTheDate
