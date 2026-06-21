/**
 * Constantes pour l'invitation de mariage
 * Lilia Marzouk & Nassim Barkallah
 */

// ============= COUPLE =============

export const COUPLE = {
  bride: {
    first: 'Lilia',
    last: 'Marzouk',
    full: 'Lilia Marzouk',
  },
  groom: {
    first: 'Nassim',
    last: 'Barkallah',
    full: 'Nassim Barkallah',
  },
  combined: 'Lilia & Nassim',
}

// ============= DATE ET HEURE =============

export const WEDDING_DATE = {
  iso: '2026-10-10T19:00:00',
  display: {
    full: '10 OCTOBRE 2026',
    day: '10',
    month: 'Octobre',
    year: '2026',
    time: '19H00',
  },
}

// ============= LIEU =============

export const VENUE = {
  name: 'Salle des Roses',
  address: '2 Rue du Clos des Moines',
  city: '95100 Argenteuil',
  country: 'France',
  fullAddress: '2 Rue du Clos des Moines, 95100 Argenteuil',
}

// ============= PROGRAMME =============

export const PROGRAMME = [
  {
    time: '19h00',
    title: 'Cérémonie',
    description: 'Échange des vœux et des alliances',
    svgType: 'heart',
  },
  {
    time: '20h00',
    title: 'Vin d\'honneur',
    description: 'Cocktail et photos',
    svgType: 'rose',
  },
  {
    time: '20h45',
    title: 'Entrée des mariés',
    description: 'Lilia et Nassim font leur entrée',
    svgType: 'crown',
  },
  {
    time: '21h15',
    title: 'Dîner de gala',
    description: 'Menu raffiné et musique live',
    svgType: 'foliage',
  },
  {
    time: '23h00',
    title: 'Pièce montée',
    description: 'Découpe du gâteau',
    svgType: 'peony',
  },
  {
    time: '23h30',
    title: 'Soirée dansante',
    description: 'Jusqu\'au bout de la nuit',
    svgType: 'rose',
  },
]

// ============= TEXTES =============

export const TEXTS = {
  envelope: {
    title: 'Vous avez reçu une invitation',
    hint: 'Cliquez pour ouvrir',
  },
  hero: {
    invitation: 'Nous vous invitons à célébrer le mariage de',
  },
  message: {
    quote: 'Votre présence illuminera ce jour unique',
    signature: 'Lilia & Nassim',
    closing: 'Avec tout notre amour',
  },
}

// ============= PALETTE DE COULEURS =============

export const COLORS = {
  burgundy: '#3b0918',      // Bordeaux profond
  cream: '#f4f0e6',         // Crème/ivoire
  gold: '#b89a5a',          // Or discret
  rosePowder: '#c9a0a6',    // Rose poudré
  foliage: '#8a9a8a',       // Vert feuillage
}
