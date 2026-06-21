import { useState } from 'react'
import { DecorativeLine, Heart } from './SVGElements'
import './RSVP.css'

/**
 * Composant RSVP - Formulaire de confirmation de présence
 */
const RSVP = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    attendance: '',
    wholeFamily: false,
    guests: [],
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleAddGuest = () => {
    setFormData(prev => ({
      ...prev,
      guests: [...prev.guests, { firstName: '', lastName: '' }]
    }))
  }

  const handleRemoveGuest = (index) => {
    setFormData(prev => ({
      ...prev,
      guests: prev.guests.filter((_, i) => i !== index)
    }))
  }

  const handleGuestChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      guests: prev.guests.map((guest, i) =>
        i === index ? { ...guest, [field]: value } : guest
      )
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Créer l'objet de réponse avec timestamp
    const response = {
      ...formData,
      timestamp: new Date().toISOString()
    }

    // Sauvegarder dans localStorage
    const existingResponses = JSON.parse(localStorage.getItem('rsvpResponses') || '[]')
    existingResponses.push(response)
    localStorage.setItem('rsvpResponses', JSON.stringify(existingResponses))

    console.log('Réponse RSVP sauvegardée:', response)

    // Afficher le message de confirmation
    setSubmitted(true)

    // Réinitialiser après 5 secondes
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        firstName: '',
        lastName: '',
        attendance: '',
        wholeFamily: false,
        guests: [],
        message: ''
      })
    }, 5000)
  }

  return (
    <section className="rsvp">
      <div className="rsvp__content">
        <DecorativeLine className="rsvp__line-top" width={100} />

        <h2 className="rsvp__title">Confirmez votre présence</h2>
        <p className="rsvp__subtitle">Merci de nous faire part de votre réponse par téléphone ou via ce formulaire</p>

        {!submitted ? (
          <form className="rsvp__form" onSubmit={handleSubmit}>
            {/* Nom et Prénom */}
            <div className="rsvp__row">
              <div className="rsvp__field">
                <label className="rsvp__label" htmlFor="firstName">
                  Prénom *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="rsvp__input"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="rsvp__field">
                <label className="rsvp__label" htmlFor="lastName">
                  Nom *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="rsvp__input"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Présence */}
            <div className="rsvp__field">
              <label className="rsvp__label">Serez-vous présent(e) ? *</label>
              <div className="rsvp__radio-group">
                <label className="rsvp__radio">
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    checked={formData.attendance === 'yes'}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="rsvp__radio-label">Oui, avec plaisir</span>
                </label>

                <label className="rsvp__radio">
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    checked={formData.attendance === 'no'}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="rsvp__radio-label">Non, malheureusement</span>
                </label>
              </div>
            </div>

            {/* Famille entière */}
            {formData.attendance === 'yes' && (
              <>
                <div className="rsvp__field">
                  <label className="rsvp__checkbox">
                    <input
                      type="checkbox"
                      name="wholeFamily"
                      checked={formData.wholeFamily}
                      onChange={handleInputChange}
                    />
                    <span className="rsvp__checkbox-label">
                      Toute ma famille pourra venir
                    </span>
                  </label>
                </div>

                {/* Invités supplémentaires */}
                <div className="rsvp__field">
                  <div className="rsvp__guests-header">
                    <label className="rsvp__label">Personnes accompagnantes</label>
                    <button
                      type="button"
                      className="rsvp__add-guest-btn"
                      onClick={handleAddGuest}
                    >
                      + Ajouter une personne
                    </button>
                  </div>

                  {formData.guests.map((guest, index) => (
                    <div key={index} className="rsvp__guest-row">
                      <input
                        type="text"
                        className="rsvp__input rsvp__input--small"
                        placeholder="Prénom"
                        value={guest.firstName}
                        onChange={(e) => handleGuestChange(index, 'firstName', e.target.value)}
                      />
                      <input
                        type="text"
                        className="rsvp__input rsvp__input--small"
                        placeholder="Nom"
                        value={guest.lastName}
                        onChange={(e) => handleGuestChange(index, 'lastName', e.target.value)}
                      />
                      <button
                        type="button"
                        className="rsvp__remove-guest-btn"
                        onClick={() => handleRemoveGuest(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Message */}
            <div className="rsvp__field">
              <label className="rsvp__label" htmlFor="message">
                Message (optionnel)
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Un mot pour les mariés ou précisez qui ne pourra pas venir..."
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
              />
            </div>

            {/* Bouton de soumission */}
            <button type="submit" className="rsvp__submit-btn">
              <Heart size={16} />
              <span>Envoyer ma réponse</span>
            </button>
          </form>
        ) : (
          <div className="rsvp__success">
            <Heart className="rsvp__success-icon" size={48} />
            <h3 className="rsvp__success-title">Merci !</h3>
            <p className="rsvp__success-message">
              Votre réponse a bien été enregistrée
            </p>
          </div>
        )}

        <DecorativeLine className="rsvp__line-bottom" width={100} />
      </div>
    </section>
  )
}

export default RSVP
