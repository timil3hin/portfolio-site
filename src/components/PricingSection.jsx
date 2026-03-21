import { useMemo, useState } from 'react'
import { SectionHeading } from './SectionHeading'
import { WHATSAPP_CHAT_URL } from '../siteConfig'

const EXCHANGE_NGN_PER_USD = 1600 // Update when you want; USD values are approximate.

const PACKAGES = [
  {
    key: 'corporate',
    title: 'Corporate',
    ngn: 175000, // Half of ₦350,000
    blurb: 'A polished business website that builds trust and drives enquiries.',
    includes: ['Domain & Hosting (1 year)', 'Business emails', 'Up to 5 pages', 'Logo support', 'On-page SEO'],
  },
  {
    key: 'ecommerce',
    title: 'E-commerce',
    ngn: 250000, // Half of ₦500,000
    blurb: 'A conversion-focused storefront with product structure + checkout polish.',
    includes: ['Domain & Hosting (1 year)', 'Business emails', 'Up to 100 products', 'Payment gateway setup', '1 month support'],
  },
  {
    key: 'custom',
    title: 'Custom',
    ngn: null, // Quoted after consultation (no fixed number yet).
    blurb: 'For dashboards, integrations, and unique feature sets.',
    includes: ['User & admin dashboard', 'Payment/integration work', 'Continuous support (milestones)', 'On-page & off-page SEO', 'Content management'],
  },
]

export function PricingSection() {
  const [currency, setCurrency] = useState('NGN')

  const packagesWithDisplayPrice = useMemo(() => {
    return PACKAGES.map((pkg) => {
      const usd = pkg.ngn ? Math.round(pkg.ngn / EXCHANGE_NGN_PER_USD) : null
      return { ...pkg, usd }
    })
  }, [])

  return (
    <section id="pricing" className="scroll-mt-20 bg-portfolio-surface px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <SectionHeading>Pricing</SectionHeading>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
          Clear starting ranges for a solo build. USD values are approximate.
        </p>

        <div className="mx-auto mt-5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setCurrency('NGN')}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors md:text-sm ${
              currency === 'NGN'
                ? 'border-portfolio-accent bg-portfolio-accent text-white'
                : 'border-white/20 bg-black/0 text-white/80 hover:border-portfolio-accent hover:text-portfolio-accent'
            }`}
          >
            NGN (₦)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors md:text-sm ${
              currency === 'USD'
                ? 'border-portfolio-accent bg-portfolio-accent text-white'
                : 'border-white/20 bg-black/0 text-white/80 hover:border-portfolio-accent hover:text-portfolio-accent'
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
        {packagesWithDisplayPrice.map((pkg) => (
          <article key={pkg.key} className="rounded-md border border-white/10 bg-black/10 p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
              {pkg.title}
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {pkg.ngn == null
                ? 'Quoted after consultation'
                : currency === 'NGN'
                  ? `₦${pkg.ngn.toLocaleString('en-US')}`
                  : `$${(pkg.usd ?? 0).toLocaleString('en-US')}`}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">{pkg.blurb}</p>

            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {pkg.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-accent" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <a
                href={WHATSAPP_CHAT_URL || '#contact'}
                target={WHATSAPP_CHAT_URL ? '_blank' : undefined}
                rel={WHATSAPP_CHAT_URL ? 'noreferrer' : undefined}
                className="inline-flex items-center justify-center rounded-md border-2 border-portfolio-accent px-5 py-2 text-sm font-semibold uppercase tracking-wider text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white"
              >
                {pkg.ngn == null ? 'Chat for quote' : 'Order on WhatsApp'}
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl justify-center">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={WHATSAPP_CHAT_URL || '#contact'}
            target={WHATSAPP_CHAT_URL ? '_blank' : undefined}
            rel={WHATSAPP_CHAT_URL ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 border-2 border-portfolio-accent px-8 py-3 text-sm font-semibold uppercase tracking-wider text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white"
          >
            Chat on WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-white/20 bg-black/0 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white/85 transition-colors hover:border-portfolio-accent hover:text-white"
          >
            Book consultation
          </a>
        </div>
      </div>
    </section>
  )
}
