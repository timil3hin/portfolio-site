import { SectionHeading } from './SectionHeading'

const STEPS = [
  {
    title: 'Discovery',
    body: 'We align on business goals, audience, and conversion priorities before writing code.',
  },
  {
    title: 'Build',
    body: 'I design, develop, and iterate quickly with clear updates and milestone reviews.',
  },
  {
    title: 'Launch',
    body: 'Your site ships with analytics, performance checks, and a focused post-launch support window.',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 bg-portfolio-surface px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <SectionHeading>How I Work</SectionHeading>
      </div>
      <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
        {STEPS.map((step, idx) => (
          <article key={step.title} className="rounded-md border border-white/10 bg-black/10 p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
              Step {idx + 1}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
