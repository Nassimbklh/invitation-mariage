import './HeroBackground.css'

/**
 * Composant HeroBackground - Fond premium pour le Hero
 * Photo de couple avec effets (blur, vignette, overlay) ou dégradé vintage
 */

const HeroBackground = ({ photoUrl = null }) => {
  return (
    <div className="hero-background">
      {/* Fond photo ou dégradé */}
      {photoUrl ? (
        <div
          className="hero-background__photo"
          style={{ backgroundImage: `url(${photoUrl})` }}
        />
      ) : (
        <div className="hero-background__gradient" />
      )}

      {/* Blur overlay */}
      <div className="hero-background__blur" />

      {/* Vignette sombre (zoom inward) */}
      <div className="hero-background__vignette" />

      {/* Overlay bordeaux semi-transparent */}
      <div className="hero-background__overlay" />
    </div>
  )
}

export default HeroBackground
