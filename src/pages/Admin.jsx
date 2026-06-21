import { useState, useEffect } from 'react'
import './Admin.css'

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [responses, setResponses] = useState([])

  const ADMIN_PASSWORD = 'LiliaNassim2026!'

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth')
    if (auth === 'true') {
      setIsAuthenticated(true)
      loadResponses()
    }
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuth', 'true')
      setError('')
      loadResponses()
    } else {
      setError('Mot de passe incorrect')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuth')
    setPassword('')
  }

  const loadResponses = () => {
    const saved = localStorage.getItem('rsvpResponses')
    if (saved) {
      setResponses(JSON.parse(saved))
    }
  }

  const exportToCSV = () => {
    if (responses.length === 0) return

    const headers = ['Date', 'Prenom', 'Nom', 'Presence', 'Famille entiere', 'Invites', 'Message']
    const rows = responses.map(r => [
      new Date(r.timestamp).toLocaleString('fr-FR'),
      r.firstName,
      r.lastName,
      r.attendance === 'yes' ? 'Oui' : 'Non',
      r.wholeFamily ? 'Oui' : 'Non',
      r.guests.map(g => g.firstName + ' ' + g.lastName).join('; ') || '-',
      r.message || '-'
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => '"' + cell + '"').join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    const dateStr = new Date().toISOString().split('T')[0]
    link.download = 'rsvp-mariage-' + dateStr + '.csv'
    link.click()
  }

  const deleteResponse = (index) => {
    if (confirm('Etes-vous sur de vouloir supprimer cette reponse ?')) {
      const updated = responses.filter((_, i) => i !== index)
      setResponses(updated)
      localStorage.setItem('rsvpResponses', JSON.stringify(updated))
    }
  }

  const clearAllResponses = () => {
    if (confirm('ATTENTION: Etes-vous sur de vouloir supprimer TOUTES les reponses ? Cette action est irreversible.')) {
      setResponses([])
      localStorage.removeItem('rsvpResponses')
    }
  }

  const stats = {
    total: responses.length,
    yes: responses.filter(r => r.attendance === 'yes').length,
    no: responses.filter(r => r.attendance === 'no').length,
    totalGuests: responses.reduce((sum, r) => sum + (r.attendance === 'yes' ? 1 + r.guests.length : 0), 0)
  }

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login__card">
          <h1 className="admin-login__title">Administration</h1>
          <p className="admin-login__subtitle">Mariage Lilia & Nassim</p>

          <form className="admin-login__form" onSubmit={handleLogin}>
            <div className="admin-login__field">
              <label className="admin-login__label" htmlFor="password">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                className="admin-login__input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entrez le mot de passe"
                autoFocus
              />
            </div>

            {error && <p className="admin-login__error">{error}</p>}

            <button type="submit" className="admin-login__btn">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="admin">
      <header className="admin__header">
        <div className="admin__header-content">
          <div>
            <h1 className="admin__title">Gestion des RSVP</h1>
            <p className="admin__subtitle">Mariage Lilia & Nassim - 10 Octobre 2026</p>
          </div>
          <button className="admin__logout-btn" onClick={handleLogout}>
            Deconnexion
          </button>
        </div>
      </header>

      <div className="admin__content">
        <div className="admin__stats">
          <div className="admin__stat-card">
            <div className="admin__stat-value">{stats.total}</div>
            <div className="admin__stat-label">Reponses totales</div>
          </div>
          <div className="admin__stat-card admin__stat-card--yes">
            <div className="admin__stat-value">{stats.yes}</div>
            <div className="admin__stat-label">Confirmations</div>
          </div>
          <div className="admin__stat-card admin__stat-card--no">
            <div className="admin__stat-value">{stats.no}</div>
            <div className="admin__stat-label">Refus</div>
          </div>
          <div className="admin__stat-card admin__stat-card--guests">
            <div className="admin__stat-value">{stats.totalGuests}</div>
            <div className="admin__stat-label">Invites totaux</div>
          </div>
        </div>

        <div className="admin__actions">
          <button className="admin__action-btn" onClick={exportToCSV} disabled={responses.length === 0}>
            Exporter en CSV
          </button>
          <button className="admin__action-btn admin__action-btn--danger" onClick={clearAllResponses} disabled={responses.length === 0}>
            Tout supprimer
          </button>
        </div>

        <div className="admin__responses">
          {responses.length === 0 ? (
            <div className="admin__empty">
              <p>Aucune reponse pour le moment</p>
            </div>
          ) : (
            <div className="admin__table-container">
              <table className="admin__table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Prenom</th>
                    <th>Nom</th>
                    <th>Presence</th>
                    <th>Famille</th>
                    <th>Invites</th>
                    <th>Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {responses.map((response, index) => (
                    <tr key={index}>
                      <td>{new Date(response.timestamp).toLocaleDateString('fr-FR')}</td>
                      <td>{response.firstName}</td>
                      <td>{response.lastName}</td>
                      <td>
                        <span className={'admin__badge admin__badge--' + response.attendance}>
                          {response.attendance === 'yes' ? 'Oui' : 'Non'}
                        </span>
                      </td>
                      <td>{response.wholeFamily ? 'Oui' : 'Non'}</td>
                      <td>
                        {response.guests.length > 0 ? (
                          <ul className="admin__guests-list">
                            {response.guests.map((guest, i) => (
                              <li key={i}>{guest.firstName} {guest.lastName}</li>
                            ))}
                          </ul>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="admin__message-cell">
                        {response.message || '-'}
                      </td>
                      <td>
                        <button
                          className="admin__delete-btn"
                          onClick={() => deleteResponse(index)}
                          title="Supprimer"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin
