import { useState } from 'react'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import SaveTheDate from './components/SaveTheDate'
import Programme from './components/Programme'
import Location from './components/Location'
import RSVP from './components/RSVP'
import Message from './components/Message'
import './App.css'

/**
 * Application principale
 * Gère la navigation entre l'enveloppe et le site principal
 */
function App() {
  const [showSite, setShowSite] = useState(false)

  const handleEnvelopeOpen = () => {
    setShowSite(true)
  }

  return (
    <div className="app">
      {/* Phase 1: Enveloppe */}
      {!showSite && <Envelope onOpen={handleEnvelopeOpen} />}

      {/* Phase 2: Site principal avec défilement */}
      {showSite && (
        <main className="main-site">
          <Hero />
          <SaveTheDate />
          <Programme />
          <Location />
          <RSVP />
          <Message />
        </main>
      )}
    </div>
  )
}

export default App
