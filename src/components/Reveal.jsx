import { useState, useEffect, useRef } from 'react'
import './Reveal.css'

/**
 * Composant de révélation au scroll
 * Utilise IntersectionObserver pour détecter l'entrée dans le viewport
 *
 * @param {Object} props
 * @param {ReactNode} props.children - Contenu à révéler
 * @param {string} props.className - Classes CSS additionnelles
 * @param {number} props.delay - Délai avant révélation (ms)
 * @param {number} props.threshold - Seuil de visibilité (0-1)
 */
const Reveal = ({
  children,
  className = '',
  delay = 0,
  threshold = 0.1,
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // Vérifier si IntersectionObserver est supporté
    if (!window.IntersectionObserver) {
      // Fallback : afficher directement si non supporté
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Appliquer le délai si spécifié
          if (delay > 0) {
            setTimeout(() => {
              setIsVisible(true)
            }, delay)
          } else {
            setIsVisible(true)
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -100px 0px', // Déclencher un peu avant d'entrer complètement
      }
    )

    const currentRef = ref.current

    if (currentRef) {
      observer.observe(currentRef)
    }

    // Cleanup
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [delay, threshold])

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'reveal--visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

export default Reveal
