/**
 * Éléments SVG élégants pour l'invitation
 * Design minimaliste luxe - Zéro emoji
 */

// ============= FLEURS =============

// Petite rose simple (3-4 pétales)
export const SmallRose = ({ className = '', size = 24, color = '#c9a0a6' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Pétales externes */}
    <circle cx="8" cy="8" r="4" fill={color} opacity="0.6" />
    <circle cx="16" cy="8" r="4" fill={color} opacity="0.6" />
    <circle cx="8" cy="16" r="4" fill={color} opacity="0.6" />
    <circle cx="16" cy="16" r="4" fill={color} opacity="0.6" />
    {/* Centre doré */}
    <circle cx="12" cy="12" r="3" fill="#b89a5a" />
  </svg>
)

// Pivoine volumineuse (multi-pétales)
export const Peony = ({ className = '', size = 32 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Pétales externes */}
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const rad = (angle * Math.PI) / 180
      const x = 16 + 10 * Math.cos(rad)
      const y = 16 + 10 * Math.sin(rad)
      return (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="5"
          ry="8"
          fill="#c9a0a6"
          opacity="0.5"
          transform={`rotate(${angle} ${x} ${y})`}
        />
      )
    })}
    {/* Pétales internes */}
    <circle cx="16" cy="16" r="6" fill="#c9a0a6" opacity="0.7" />
    {/* Centre */}
    <circle cx="16" cy="16" r="3" fill="#b89a5a" />
  </svg>
)

// Feuillage discret
export const Foliage = ({ className = '', size = 20 }) => (
  <svg
    className={className}
    width={size}
    height={size * 1.5}
    viewBox="0 0 20 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Tige */}
    <path d="M 10 0 Q 9 15, 10 30" stroke="#8a9a8a" strokeWidth="1" fill="none" />
    {/* Feuilles */}
    <ellipse cx="7" cy="10" rx="3" ry="5" fill="#8a9a8a" opacity="0.6" transform="rotate(-30 7 10)" />
    <ellipse cx="13" cy="15" rx="3" ry="5" fill="#8a9a8a" opacity="0.6" transform="rotate(30 13 15)" />
    <ellipse cx="7" cy="22" rx="2.5" ry="4" fill="#8a9a8a" opacity="0.5" transform="rotate(-25 7 22)" />
  </svg>
)

// ============= ORNEMENTS =============

// Fioriture art nouveau
export const Flourish = ({ className = '', width = 100, color = '#b89a5a' }) => (
  <svg
    className={className}
    width={width}
    height={width / 5}
    viewBox="0 0 100 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Courbe centrale */}
    <path
      d="M 0 10 Q 25 5, 50 10 T 100 10"
      stroke={color}
      strokeWidth="0.8"
      fill="none"
      opacity="0.7"
    />
    <path
      d="M 0 10 Q 25 15, 50 10 T 100 10"
      stroke={color}
      strokeWidth="0.8"
      fill="none"
      opacity="0.7"
    />
    {/* Point central */}
    <circle cx="50" cy="10" r="1.5" fill={color} opacity="0.8" />
  </svg>
)

// Ligne fine décorative
export const DecorativeLine = ({ className = '', width = 80, color = '#b89a5a' }) => (
  <svg
    className={className}
    width={width}
    height="2"
    viewBox={`0 0 ${width} 2`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line x1="0" y1="1" x2={width} y2="1" stroke={color} strokeWidth="1" opacity="0.5" />
  </svg>
)

// Cercle fin pour timeline
export const TimelineCircle = ({ className = '', size = 12, color = '#b89a5a' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="6" cy="6" r="5" stroke={color} strokeWidth="1" fill="white" />
    <circle cx="6" cy="6" r="2" fill={color} />
  </svg>
)

// Petite couronne
export const Crown = ({ className = '', size = 24, color = '#b89a5a' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 4 16 L 6 8 L 12 12 L 18 8 L 20 16 L 12 14 Z"
      fill={color}
      opacity="0.7"
    />
    <circle cx="6" cy="8" r="1.5" fill={color} />
    <circle cx="12" cy="12" r="1.5" fill={color} />
    <circle cx="18" cy="8" r="1.5" fill={color} />
  </svg>
)

// Cœur simplifié
export const Heart = ({ className = '', size = 20, color = '#c9a0a6' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 10 18 C 10 18, 3 12, 3 7 C 3 4, 5 2, 7 2 C 9 2, 10 4, 10 4 C 10 4, 11 2, 13 2 C 15 2, 17 4, 17 7 C 17 12, 10 18, 10 18 Z"
      fill={color}
      opacity="0.6"
    />
  </svg>
)

// Monogramme LN pour le sceau
export const Monogram = ({ className = '', size = 40, color = '#b89a5a' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* L */}
    <path
      d="M 12 10 L 12 30 L 18 30 L 18 28 L 14 28 L 14 10 Z"
      fill={color}
    />
    {/* N */}
    <path
      d="M 22 10 L 22 30 L 24 30 L 24 14 L 28 30 L 30 30 L 30 10 L 28 10 L 28 26 L 24 10 Z"
      fill={color}
    />
  </svg>
)

// Cadre ovale élégant pour Hero
export const OvalFrame = ({ className = '', width = 600, height = 400 }) => (
  <svg
    className={className}
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Cadre ovale principal */}
    <ellipse
      cx={width / 2}
      cy={height / 2}
      rx={width / 2 - 10}
      ry={height / 2 - 10}
      stroke="#b89a5a"
      strokeWidth="1.5"
      fill="none"
      opacity="0.6"
    />
    {/* Cadre intérieur */}
    <ellipse
      cx={width / 2}
      cy={height / 2}
      rx={width / 2 - 15}
      ry={height / 2 - 15}
      stroke="#b89a5a"
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />
  </svg>
)

export default {
  SmallRose,
  Peony,
  Foliage,
  Flourish,
  DecorativeLine,
  TimelineCircle,
  Crown,
  Heart,
  Monogram,
  OvalFrame,
}
