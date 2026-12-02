// ---- Update your WhatsApp number here (country code, no + or spaces) ----
export const WHATSAPP_NUMBER = '923000000000'

// Brand assets (served from /public)
export const LOGO_SRC = '/logo.jfif'
export const PACKET_SRC = '/packet.jfif'
// The logo badge fills ~82% of the image; zoom so circular crops show only the badge
export const LOGO_ZOOM = 1.2

export const BRAND = {
  name: 'Mughal-e-Khaas Nimko',
  short: 'MKN',
  tagline: 'Har Dana Khushiyon Ka Khazana',
}

export const waLink = (text = '') =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const formatPKR = (n) => `Rs. ${Number(n || 0).toLocaleString('en-PK')}`
