import { SectionHeading } from './SectionHeading'

const RESULTS = [
  { metric: '+38%', label: 'Qualified leads in 90 days' },
  { metric: '-42%', label: 'Median page load time' },
  { metric: '+27%', label: 'Visitor-to-inquiry conversion' },
]

export function ResultsSection() {
  return (
    <section id="results" className="scroll-mt-20 bg-portfolio-surface px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <SectionHeading>Client Results</SectionHeading>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
        {RESULTS.map((item) => (
          <article
            key={item.label}
            className="rounded-md border border-white/10 bg-black/10 px-5 py-7 text-center"
          >
            <p className="text-3xl font-bold text-white md:text-4xl">{item.metric}</p>
            <p className="mt-2 text-sm text-white/75">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
