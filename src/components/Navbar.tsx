import { HIRE_MAILTO, WHATSAPP_CHAT_URL } from '../siteConfig'

const ACTIVE_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  services: 'Services',
  process: 'Process',
  projects: 'Projects',
  results: 'Results',
  pricing: 'Pricing',
  faq: 'FAQ',
  contact: 'Contact',
}

function LogoMark() {
  return (
    <svg
      className="h-9 w-9 shrink-0 text-[#5b8cff]"
      viewBox="0 0 256 256"
      aria-hidden
    >
      <polygon
        fill="currentColor"
        fillOpacity="0.35"
        points="172,110 98,110 36.2,188 110.2,188 159.7,188 233.7,188"
      />
      <polygon
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
        points="90,99 28.2,177 151.7,177"
      />
      <polygon
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
        points="164,99 102.2,177 225.7,177"
      />
      <line stroke="currentColor" strokeWidth="10" x1="90" y1="99" x2="163.8" y2="99" />
    </svg>
  )
}

function HireIcon() {
  return (
    <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center text-portfolio-accent">
      <svg
        className="absolute text-portfolio-accent/35"
        viewBox="0 0 60 60"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M30.78,9.87c13.52,0,24.46,9.58,24.46,21.41a19.4,19.4,0,0,1-5,12.95l2.9,9.82L42.37,50.1A27.51,27.51,0,0,1,30.78,52.68,26.84,26.84,0,0,1,16.78,48.82C10.42,45,6.24,38.52,6.24,31.2,6.24,19.53,17.26,9.87,30.78,9.87Z"
        />
      </svg>
      <svg className="relative" viewBox="0 0 60 60" fill="none" aria-hidden>
        <path
          stroke="currentColor"
          strokeWidth="2.2"
          d="M27.78,5.87c13.52,0,24.46,9.58,24.46,21.41a19.4,19.4,0,0,1-5,12.95l2.9,9.82L39.37,46.1A27.51,27.51,0,0,1,27.78,48.68,26.84,26.84,0,0,1,13.78,44.82C7.42,41,3.24,34.52,3.24,27.2,3.24,15.53,14.26,5.87,27.78,5.87Z"
        />
      </svg>
    </span>
  )
}

interface NavbarProps {
  activeId: string
}

export function Navbar({ activeId }: NavbarProps) {
  const currentId = ACTIVE_LABELS[activeId] ? activeId : 'home'
  const currentLabel = ACTIVE_LABELS[currentId]

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/5 bg-portfolio-nav/95 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 py-3 md:px-6 md:py-4">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          <a
            href="#home"
            className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2"
            aria-label="Back to the homepage"
          >
            <LogoMark />
          </a>
          <span className="hidden h-6 w-px shrink-0 bg-white/25 sm:block" aria-hidden />
        </div>

        <a
          href={`#${currentId}`}
          className="justify-self-center text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:text-portfolio-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2 sm:text-xs"
          aria-label={`Current section: ${currentLabel}`}
        >
          {currentLabel}
        </a>

        <a
          href={WHATSAPP_CHAT_URL || HIRE_MAILTO}
          target={WHATSAPP_CHAT_URL ? '_blank' : undefined}
          rel={WHATSAPP_CHAT_URL ? 'noreferrer' : undefined}
          className="justify-self-end flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:text-portfolio-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent focus-visible:ring-offset-2 sm:text-xs"
        >
          <HireIcon />
          <span>Hire me</span>
        </a>
      </div>
    </header>
  )
}
