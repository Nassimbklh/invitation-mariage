import { useEffect, useRef } from 'react'
import './Confetti.css'

/**
 * Composant Confetti - Feu d'artifice et confettis à l'ouverture
 * Animation Canvas haute performance avec particules
 */

const Confetti = ({ onComplete }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Couleurs premium
    const colors = ['#d4af37', '#c9a0a6', '#f9f5f0', '#f4d88a', '#ffffff']

    // Classe Particle pour confettis
    class Particle {
      constructor(x, y, type = 'confetti') {
        this.x = x
        this.y = y
        this.type = type

        if (type === 'confetti') {
          // Confettis qui tombent
          this.vx = (Math.random() - 0.5) * 8
          this.vy = Math.random() * -10 - 5
          this.gravity = 0.3
          this.rotation = Math.random() * 360
          this.rotationSpeed = (Math.random() - 0.5) * 10
          this.size = Math.random() * 8 + 4
          this.shape = Math.random() > 0.5 ? 'rect' : 'circle'
        } else {
          // Feu d'artifice burst
          const angle = Math.random() * Math.PI * 2
          const speed = Math.random() * 6 + 3
          this.vx = Math.cos(angle) * speed
          this.vy = Math.sin(angle) * speed
          this.gravity = 0.08
          this.alpha = 1
          this.decay = 0.015
          this.size = Math.random() * 4 + 2
          this.shape = 'circle'
        }

        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.life = 1
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.vy += this.gravity

        if (this.type === 'confetti') {
          this.rotation += this.rotationSpeed
          this.vx *= 0.99
          this.life -= 0.005
        } else {
          this.alpha -= this.decay
          this.life = this.alpha
        }

        return this.life > 0 && this.y < canvas.height + 50
      }

      draw(ctx) {
        ctx.save()
        ctx.globalAlpha = this.type === 'firework' ? this.alpha : this.life

        if (this.shape === 'rect') {
          ctx.translate(this.x, this.y)
          ctx.rotate((this.rotation * Math.PI) / 180)
          ctx.fillStyle = this.color
          ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 1.5)
        } else {
          ctx.fillStyle = this.color
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      }
    }

    const particles = []

    // Créer le feu d'artifice burst initial (centre écran)
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2

    for (let i = 0; i < 80; i++) {
      particles.push(new Particle(centerX, centerY, 'firework'))
    }

    // Créer des confettis depuis différentes positions
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * canvas.width
      const y = -20
      particles.push(new Particle(x, y, 'confetti'))
    }

    // Animation loop
    let animationId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Mettre à jour et dessiner chaque particule
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i]
        if (particle.update()) {
          particle.draw(ctx)
        } else {
          particles.splice(i, 1)
        }
      }

      // Continuer tant qu'il y a des particules
      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate)
      } else {
        // Animation terminée
        if (onComplete) {
          setTimeout(onComplete, 300)
        }
      }
    }

    animate()

    // Cleanup
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [onComplete])

  return (
    <div className="confetti-container">
      <canvas ref={canvasRef} className="confetti-canvas" />
    </div>
  )
}

export default Confetti
