import { COUPLE, WEDDING_DATE, VENUE, TEXTS } from '../utils/constants'
import { SmallRose, Peony, Foliage, Flourish } from './SVGElements'
import './Hero.css'

/**
 * Section Hero - Médaillon ovale élégant
 */
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        {/* Texte invitation */}
        <p className="hero__invitation">{TEXTS.hero.invitation}</p>

        {/* Médaillon ovale */}
        <div className="hero__medallion">
          {/* Ornements floraux */}
          <SmallRose className="hero__ornament hero__ornament--top-left" size={32} />
          <Peony className="hero__ornament hero__ornament--top-right" size={40} />
          <Foliage className="hero__ornament hero__ornament--bottom-left" size={24} />
          <SmallRose className="hero__ornament hero__ornament--bottom-right" size={28} />

          {/* Contenu du médaillon */}
          <div className="hero__medallion-content">
            {/* Noms */}
            <div className="hero__names">
              <h1 className="hero__name">{COUPLE.bride.full}</h1>
              <span className="hero__ampersand">&</span>
              <h1 className="hero__name">{COUPLE.groom.full}</h1>
            </div>

            {/* Fioriture */}
            <Flourish className="hero__flourish" width={120} />

            {/* Date et heure */}
            <div className="hero__datetime">
              <p className="hero__date">{WEDDING_DATE.display.full}</p>
              <p className="hero__time">À {WEDDING_DATE.display.time}</p>
            </div>

            {/* Lieu */}
            <div className="hero__venue">
              <p className="hero__venue-name">{VENUE.name}</p>
              <p className="hero__venue-address">{VENUE.address}</p>
              <p className="hero__venue-city">{VENUE.city}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
