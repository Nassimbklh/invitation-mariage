import './Card.css'

/**
 * Composant Card - Conteneur élégant pour les sections
 * Style faire-part avec bordures et ornements
 *
 * @param {Object} props
 * @param {ReactNode} props.children - Contenu de la carte
 * @param {string} props.title - Titre optionnel (affiché en script)
 * @param {string} props.className - Classes CSS additionnelles
 */
const Card = ({ children, title, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {title && <h2 className="card__title">{title}</h2>}
      <div className="card__content">{children}</div>
    </div>
  )
}

export default Card
