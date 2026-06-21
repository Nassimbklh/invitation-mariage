import { PROGRAMME } from '../utils/constants'
import { Heart, SmallRose, Crown, Foliage, Peony, TimelineCircle } from './SVGElements'
import './Programme.css'

/**
 * Section Programme - Timeline élégante avec SVG
 */

// Mapping des SVG selon le type
const getSVGIcon = (svgType) => {
  switch (svgType) {
    case 'heart':
      return <Heart size={20} />
    case 'rose':
      return <SmallRose size={20} />
    case 'crown':
      return <Crown size={22} />
    case 'foliage':
      return <Foliage size={18} />
    case 'peony':
      return <Peony size={24} />
    default:
      return <TimelineCircle size={12} />
  }
}

const Programme = () => {
  return (
    <section className="programme">
      <div className="programme__content">
        <h2 className="programme__title">Programme de la Journée</h2>

        <div className="timeline">
          {PROGRAMME.map((item, index) => (
            <div key={index} className="timeline__item">
              {/* Icône SVG */}
              <div className="timeline__icon">
                {getSVGIcon(item.svgType)}
              </div>

              {/* Contenu */}
              <div className="timeline__content">
                <span className="timeline__time">{item.time}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programme
