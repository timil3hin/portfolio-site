import { WHATSAPP_CHAT_URL } from '../siteConfig'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className="h-5 w-5">
      <path
        fill="currentColor"
        d="M19.11 18.18c-.21-.1-1.25-.62-1.44-.69-.19-.07-.33-.1-.48.1-.15.2-.55.69-.67.83-.12.15-.25.17-.46.07-.21-.1-.87-.32-1.65-1.02-.61-.54-1.02-1.21-1.14-1.42-.12-.21-.01-.33.09-.43.1-.1.21-.25.31-.37.1-.12.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.48-1.2-.65-1.64-.17-.43-.34-.37-.48-.38-.13-.01-.28-.01-.43-.01-.15 0-.39.06-.6.26-.21.2-.8.78-.8 1.9 0 1.12.82 2.2.94 2.35.12.15 1.6 2.48 3.87 3.48 1.69.73 2.03.59 2.39.55.36-.04 1.17-.48 1.34-.95.17-.47.17-.88.12-.95-.05-.08-.19-.13-.4-.23Z"
      />
      <path
        fill="currentColor"
        d="M16 3C9.93 3 5 7.93 5 14c0 2.17.63 4.2 1.7 5.88L5.3 27l7.35-1.39A9.93 9.93 0 0 0 16 25c6.07 0 11-4.93 11-11S22.07 3 16 3Zm0 20c-1.52 0-3-.4-4.29-1.16l-.3-.18-4.37.83.9-4.24-.2-.32A8.94 8.94 0 0 1 7 14c0-4.96 4.04-9 9-9s9 4.04 9 9-4.04 9-9 9Z"
      />
    </svg>
  )
}

export function WhatsAppFloating() {
  if (!WHATSAPP_CHAT_URL) return null

  return (
    <a
      href={WHATSAPP_CHAT_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[80] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl"
    >
      <WhatsAppIcon />
    </a>
  )
}

