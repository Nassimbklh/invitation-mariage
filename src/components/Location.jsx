import { VENUE } from '../utils/constants'
import { DecorativeLine } from './SVGElements'
import './Location.css'

/**
 * Section Location - Carte Google Maps
 */
const Location = () => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE.fullAddress)}`

  return (
    <section className="location">
      <div className="location__content">
        <DecorativeLine className="location__line-top" width={80} />

        <h2 className="location__title">Le Lieu</h2>

        <div className="location__info">
          <h3 className="location__venue-name">{VENUE.name}</h3>
          <p className="location__address">{VENUE.address}</p>
          <p className="location__city">{VENUE.city}</p>
        </div>

        <div className="location__map-container">
          <iframe
            className="location__map"
            src="https://www.google.com/maps?q=2+Rue+du+Clos+des+Moines,+95100+Argenteuil,+France&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localisation de la salle"
          />
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="location__directions"
        >
          Obtenir l'itinéraire
        </a>

        <DecorativeLine className="location__line-bottom" width={80} />
      </div>
    </section>
  )
}

export default Location
