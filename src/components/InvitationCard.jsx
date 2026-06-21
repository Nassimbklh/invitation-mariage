import { DetailedRose, DetailedPeony, Foliage, Flourish, VintagePin, DentelleLuxe } from './SVGElements'
import { COUPLE, WEDDING_DATE, VENUE, PROGRAMME } from '../utils/constants'
import './InvitationCard.css'

/**
 * Carte d'invitation finale qui sort de l'enveloppe
 * Design simple et élégant avec dentelle et fleurs
 */
const InvitationCard = () => {
  return (
    <div className="invitation-card-container">
      {/* Fond bordeaux */}
      <div className="invitation-card-background"></div>

      {/* Carte principale */}
      <div className="invitation-card">
        {/* Dentelle luxe autour de la carte */}
        <DentelleLuxe className="invitation-card__dentelle" />

        {/* Épingle en haut */}
        <VintagePin className="invitation-card__pin" />

        {/* Contenu de la carte */}
        <div className="invitation-card__content">
          {/* En-tête */}
          <div className="invitation-card__header">
            <p className="invitation-card__intro">Vous êtes cordialement invités à célébrer</p>
            <h1 className="invitation-card__title">Le Mariage de</h1>
          </div>

          {/* Noms des mariés */}
          <div className="invitation-card__names">
            <h2 className="invitation-card__name">{COUPLE.bride.full}</h2>
            <span className="invitation-card__ampersand">&</span>
            <h2 className="invitation-card__name">{COUPLE.groom.full}</h2>
          </div>

          {/* Fioriture */}
          <Flourish className="invitation-card__flourish" width={120} />

          {/* Date et heure */}
          <div className="invitation-card__datetime">
            <p className="invitation-card__date">{WEDDING_DATE.display.full}</p>
            <p className="invitation-card__time">À {WEDDING_DATE.display.time}</p>
          </div>

          {/* Ligne séparatrice */}
          <div className="invitation-card__divider"></div>

          {/* Lieu */}
          <div className="invitation-card__venue">
            <h3 className="invitation-card__venue-name">{VENUE.name}</h3>
            <p className="invitation-card__venue-address">{VENUE.address}</p>
            <p className="invitation-card__venue-city">{VENUE.city}</p>
          </div>

          {/* Programme simplifié */}
          <div className="invitation-card__programme">
            <h4 className="invitation-card__programme-title">Programme</h4>
            <div className="invitation-card__programme-list">
              {PROGRAMME.map((item, index) => (
                <div key={index} className="invitation-card__programme-item">
                  <span className="invitation-card__programme-time">{item.time}</span>
                  <span className="invitation-card__programme-event">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Message final */}
          <div className="invitation-card__footer">
            <p className="invitation-card__message">
              Votre présence illuminera ce jour unique
            </p>
            <p className="invitation-card__signature">Lilia & Nassim</p>
          </div>
        </div>

        {/* Fleurs décoratives aux coins */}
        <DetailedPeony className="invitation-card__flower invitation-card__flower--top-left" size={70} />
        <DetailedRose className="invitation-card__flower invitation-card__flower--top-right" size={65} color="var(--rose-powder)" />
        <Foliage className="invitation-card__flower invitation-card__flower--bottom-left" width={60} />
        <DetailedRose className="invitation-card__flower invitation-card__flower--bottom-right" size={65} color="var(--cream)" />
      </div>
    </div>
  )
}

export default InvitationCard
