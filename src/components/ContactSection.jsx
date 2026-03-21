import { useState } from 'react'
import { SectionHeading } from './SectionHeading'
import { HIRE_MAILTO } from '../siteConfig'
import { WHATSAPP_CHAT_URL } from '../siteConfig'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  function validate() {
    const next = { name: '', email: '', service: '', budget: '', timeline: '', message: '' }
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter a valid email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.'
    if (!service) next.service = 'Please select a service.'
    if (!budget) next.budget = 'Please choose a budget range.'
    if (!timeline) next.timeline = 'Please choose a timeline.'
    if (!message.trim()) next.message = 'Please enter a message.'
    setErrors(next)
    return (
      !next.name &&
      !next.email &&
      !next.service &&
      !next.budget &&
      !next.timeline &&
      !next.message
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (WHATSAPP_CHAT_URL) {
      const text = [
        'Hi! I want to book a website consultation.',
        `Name: ${name}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Budget: ${budget}`,
        `Timeline: ${timeline}`,
        `Message: ${message}`,
      ].join('\n')
      const url = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(text)}`
      window.open(url, '_blank', 'noopener,noreferrer')
      setSent(true)
    } else {
      setSent(true)
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-portfolio-surface px-6 py-24 text-center md:py-28"
    >
      <div className="mx-auto max-w-xl">
        <SectionHeading>Contact</SectionHeading>
        <p className="mb-10 text-base font-light leading-relaxed text-white/90 md:text-lg">
          Have a question or want to work together? Leave your details and I&apos;ll get back to
          you as soon as possible.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-4">
          <a
            href={WHATSAPP_CHAT_URL || '#contact'}
            target={WHATSAPP_CHAT_URL ? '_blank' : undefined}
            rel={WHATSAPP_CHAT_URL ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 border-2 border-portfolio-accent px-7 py-3 text-xs font-semibold uppercase tracking-wider text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white md:text-sm"
            aria-label={WHATSAPP_CHAT_URL ? 'Chat on WhatsApp' : 'WhatsApp number not set'}
          >
            Chat on WhatsApp
          </a>
          <a
            href={HIRE_MAILTO}
            className="inline-flex items-center gap-2 border border-white/20 bg-black/0 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:border-portfolio-accent hover:text-white md:text-sm"
          >
            Email consultation
          </a>
        </div>
        <form onSubmit={handleSubmit} className="text-left" noValidate>
          <div className="mb-6">
            <label htmlFor="name" className="sr-only">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-0 bg-portfolio-input px-4 py-4 text-white placeholder:text-white/40 focus:outline focus:outline-2 focus:outline-portfolio-accent"
            />
            {errors.name ? (
              <p className="mt-2 text-sm text-portfolio-accent">{errors.name}</p>
            ) : null}
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-0 bg-portfolio-input px-4 py-4 text-white placeholder:text-white/40 focus:outline focus:outline-2 focus:outline-portfolio-accent"
            />
            {errors.email ? (
              <p className="mt-2 text-sm text-portfolio-accent">{errors.email}</p>
            ) : null}
          </div>
          <div className="mb-8">
            <label htmlFor="service" className="sr-only">
              Service
            </label>
            <select
              id="service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mb-4 w-full border-0 bg-portfolio-input px-4 py-4 text-white focus:outline focus:outline-2 focus:outline-portfolio-accent"
            >
              <option value="" className="bg-portfolio-input">
                Select service
              </option>
              <option value="Web Development" className="bg-portfolio-input">
                Web Development
              </option>
              <option value="E-commerce" className="bg-portfolio-input">
                E-commerce
              </option>
              <option value="SEO + Optimization" className="bg-portfolio-input">
                SEO + Optimization
              </option>
              <option value="Maintenance" className="bg-portfolio-input">
                Maintenance
              </option>
            </select>
            {errors.service ? (
              <p className="mb-3 text-sm text-portfolio-accent">{errors.service}</p>
            ) : null}
            <label htmlFor="budget" className="sr-only">
              Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mb-4 w-full border-0 bg-portfolio-input px-4 py-4 text-white focus:outline focus:outline-2 focus:outline-portfolio-accent"
            >
              <option value="" className="bg-portfolio-input">
                Select budget range
              </option>
              <option value="$800-$1500" className="bg-portfolio-input">
                $800 - $1,500
              </option>
              <option value="$1500-$3500" className="bg-portfolio-input">
                $1,500 - $3,500
              </option>
              <option value="$3500+" className="bg-portfolio-input">
                $3,500+
              </option>
            </select>
            {errors.budget ? (
              <p className="mb-3 text-sm text-portfolio-accent">{errors.budget}</p>
            ) : null}
            <label htmlFor="timeline" className="sr-only">
              Timeline
            </label>
            <select
              id="timeline"
              name="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="mb-4 w-full border-0 bg-portfolio-input px-4 py-4 text-white focus:outline focus:outline-2 focus:outline-portfolio-accent"
            >
              <option value="" className="bg-portfolio-input">
                Select timeline
              </option>
              <option value="1-2 weeks" className="bg-portfolio-input">
                1 - 2 weeks
              </option>
              <option value="3-6 weeks" className="bg-portfolio-input">
                3 - 6 weeks
              </option>
              <option value="6+ weeks" className="bg-portfolio-input">
                6+ weeks
              </option>
            </select>
            {errors.timeline ? (
              <p className="mb-3 text-sm text-portfolio-accent">{errors.timeline}</p>
            ) : null}
            <label htmlFor="message" className="sr-only">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-y border-0 bg-portfolio-input px-4 py-4 text-white placeholder:text-white/40 focus:outline focus:outline-2 focus:outline-portfolio-accent"
            />
            {errors.message ? (
              <p className="mt-2 text-sm text-portfolio-accent">{errors.message}</p>
            ) : null}
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="text-sm font-bold uppercase tracking-widest text-white underline decoration-portfolio-accent decoration-4 underline-offset-8 hover:text-portfolio-accent"
            >
              Submit
            </button>
          </div>
          {sent ? (
            <p className="mt-6 text-center text-sm text-white/80" role="status">
              Thanks — your request is ready. If WhatsApp is configured, we opened your chat in a new tab.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
