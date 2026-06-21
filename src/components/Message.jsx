import { TEXTS } from '../utils/constants'
import { SmallRose, Foliage, Heart } from './SVGElements'
import './Message.css'

/**
 * Section Message Final avec ornements SVG
 */
const Message = () => {
  return (
    <section className="message">
      <div className="message__content">
        {/* Ornements floraux */}
        <div className="message__ornaments-top">
          <SmallRose className="message__rose message__rose--left" size={28} />
          <Heart className="message__heart" size={24} />
          <SmallRose className="message__rose message__rose--right" size={28} />
        </div>

        {/* Citation */}
        <p className="message__quote">"{TEXTS.message.quote}"</p>

        {/* Signature */}
        <p className="message__signature">{TEXTS.message.signature}</p>

        {/* Message de clôture */}
        <p className="message__closing">{TEXTS.message.closing}</p>

        {/* Ornements floraux bas */}
        <div className="message__ornaments-bottom">
          <Foliage size={20} />
        </div>
      </div>
    </section>
  )
}

export default Message
