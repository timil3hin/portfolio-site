/** Update for your inbox — used by “Hire me” in the header. */
export const HIRE_MAILTO =
  'mailto:hello@example.com?subject=' +
  encodeURIComponent("Hi — I'd like to work with you")

/**
 * WhatsApp chat link (wa.me).
 * Format: digits only, no "+" (example: 2348148882303)
 * Leave empty to disable WhatsApp deep links until you set your number.
 */
export const WHATSAPP_NUMBER = '2349070312195'

export const WHATSAPP_CHAT_URL = WHATSAPP_NUMBER ? `https://wa.me/${2349070312195}` : ''

export const WHATSAPP_TEL_URL = WHATSAPP_NUMBER ? `tel:+${2349070312195}` : ''
