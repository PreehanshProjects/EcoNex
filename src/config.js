// Central place to update contact details without touching components.
// Update WHATSAPP_NUMBER to the real number (international format, digits only).
export const WHATSAPP_NUMBER = '23052515502'

// Social profiles shown in the footer. Set to '' (empty) to hide a given icon.
// Replace the placeholder handles with the real ECONEX profiles.
export const SOCIAL = {
  instagram: 'https://instagram.com/econex.mu',
  facebook: 'https://facebook.com/econex.mu',
  tiktok: '',
  linkedin: '',
}

// Optional lead-capture endpoint for the wholesale form (e.g. a Formspree /
// Getform / Basin URL). Leave '' to fall back to a pre-filled WhatsApp message.
export const FORM_ENDPOINT = ''

const GREETINGS = {
  general: {
    en: "Hi ECONEX — I'd love to learn more about your brands.",
    fr: 'Bonjour ECONEX — j’aimerais en savoir plus sur vos marques.',
  },
  wholesale: {
    en: "Hi ECONEX, I'm interested in becoming a stockist / wholesale partner.",
    fr: 'Bonjour ECONEX, je souhaite devenir revendeur / partenaire grossiste.',
  },
}

/**
 * Build a wa.me deep link with a pre-filled, language-aware greeting.
 * @param {'general'|'wholesale'} kind
 * @param {string} lang current i18n language code
 */
export function waLink(kind = 'general', lang = 'en') {
  const phone = String(WHATSAPP_NUMBER).replace(/[^0-9]/g, '')
  const table = GREETINGS[kind] || GREETINGS.general
  const text = table[lang] || table.en
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
