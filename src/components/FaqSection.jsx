import { useState } from 'react'
import { SectionHeading } from './SectionHeading'

const FAQ_ITEMS = [
  {
    q: 'How long does a website project usually take?',
    a: 'A focused marketing site usually takes 1 to 3 weeks. Larger builds with custom dashboards, e-commerce, or complex integrations can take 4 to 10 weeks.',
  },
  {
    q: 'How do you price projects?',
    a: 'Pricing is project-based and tied to scope, complexity, and timeline. I can also phase work into milestones so you can launch quickly and iterate.',
  },
  {
    q: 'Do you only design, or do you also build?',
    a: 'Both. I handle UX direction, frontend build, backend integration, performance tuning, and deployment setup.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. Every project includes a handover window for fixes and refinement, plus optional ongoing maintenance and optimization.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="scroll-mt-20 bg-portfolio-surface px-6 py-24 md:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <SectionHeading>FAQ</SectionHeading>
        </div>
        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = idx === open
            return (
              <article key={item.q} className="rounded-md border border-white/10 bg-black/10">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : idx)}
                >
                  <span className="text-sm font-semibold text-white md:text-base">{item.q}</span>
                  <span className="text-lg text-portfolio-accent" aria-hidden>
                    {expanded ? '−' : '+'}
                  </span>
                </button>
                {expanded ? (
                  <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-white/80 md:text-base">
                    {item.a}
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
