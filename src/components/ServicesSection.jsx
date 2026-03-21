import { SectionHeading } from './SectionHeading'
import { WHATSAPP_CHAT_URL } from '../siteConfig'

const METRICS = [
  { label: 'Projects Delivered', value: '20+' },
  { label: 'Avg. First Draft', value: '7 days' },
  { label: 'Post-launch Support', value: '30 days' },
]

const SERVICES = [
  {
    title: 'Web Development',
    description:
      'Custom marketing sites and web apps built for performance, accessibility, and clear conversion paths.',
  },
  {
    title: 'E-commerce Build',
    description:
      'Conversion-focused storefronts with clean product architecture, checkout flow polish, and analytics setup.',
  },
  {
    title: 'SEO + Technical Cleanup',
    description:
      'On-page SEO, Core Web Vitals improvements, and structured content so your site can rank and convert.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 bg-portfolio-surface px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <SectionHeading>Services</SectionHeading>
        <p className="mx-auto max-w-3xl text-base font-light leading-relaxed text-white/85 md:text-lg">
          I run a focused freelance studio for businesses that want websites built for real outcomes:
          better speed, better UX, and more qualified leads.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
        {METRICS.map((item) => (
          <article
            key={item.label}
            className="rounded-md border border-white/10 bg-black/10 px-4 py-6 text-center"
          >
            <p className="text-3xl font-bold text-white md:text-4xl">{item.value}</p>
            <p className="mt-2 text-sm uppercase tracking-wide text-white/65">{item.label}</p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="rounded-md border border-white/10 bg-black/10 p-6 text-left"
          >
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
              {service.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl justify-center">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={WHATSAPP_CHAT_URL || '#contact'}
            target={WHATSAPP_CHAT_URL ? '_blank' : undefined}
            rel={WHATSAPP_CHAT_URL ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 border-2 border-portfolio-accent px-7 py-3 text-sm font-semibold uppercase tracking-wider text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white"
            aria-label={WHATSAPP_CHAT_URL ? 'Chat on WhatsApp' : 'Go to contact form'}
          >
            Chat on WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-white/20 bg-black/0 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white/85 transition-colors hover:border-portfolio-accent hover:text-white"
          >
            Book consultation
          </a>
        </div>
      </div>
    </section>
  )
}
