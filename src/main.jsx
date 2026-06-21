import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Admin from './pages/Admin.jsx'
import './index.css'

/**
 * Point d'entrée de l'application
 * Bootstrap React et injection dans le DOM
 */

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin-mariage-lilia-nassim-2026" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
