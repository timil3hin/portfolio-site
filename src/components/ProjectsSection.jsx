import { useMemo, useState } from 'react'
import { SectionHeading } from './SectionHeading'

const PROJECTS = [
  {
    key: 'lifeinvader',
    title: 'lifeinvader',
    tag: 'Social Media App',
    description:
      'Full stack social media application built with React, Node.js, Express.js, MongoDB, Socket.io and AWS S3.',
    live: 'https://lifeinvadersocial.herokuapp.com/',
    learn: 'https://github.com/bscottnz/life-invader-frontend',
    image:
      'https://placehold.co/920x560/0f172a/e31b6d/png?font=raleway&text=lifeinvader+preview',
    panel: '#3b18cc',
    reverse: false,
    type: 'Web App',
  },
  {
    key: 'chakra',
    title: 'Chakra Chat',
    tag: 'Messaging App',
    description:
      'Instant messaging application built with Next.JS, Firebase and Chakra UI.',
    live: 'https://nextjs-chakra-chatapp-qnhb6dq42-bscottnz.vercel.app/',
    learn: 'https://github.com/bscottnz/nextjs-chakra-chatapp',
    image:
      'https://placehold.co/920x560/111827/61dafb/png?font=raleway&text=Chakra+Chat',
    panel: '#3b18cc',
    reverse: true,
    type: 'Web App',
  },
  {
    key: 'retro',
    title: 'Retro-Sketch',
    tag: 'Pixel Sketch App',
    description: 'Create pixel art with a variety of drawing tools.',
    live: 'https://bscottnz.github.io/esketch/',
    learn: 'https://github.com/bscottnz/esketch',
    image:
      'https://placehold.co/920x560/1e293b/f97316/png?font=raleway&text=Retro-Sketch',
    panel: '#3b18cc',
    reverse: false,
    type: 'Marketing',
  },
  {
    key: 'todo',
    title: '// TO-DO',
    tag: 'Productivity App',
    description: 'Keep track of tasks with custom project folders and notes.',
    live: 'https://bscottnz.github.io/todo/',
    learn: 'https://github.com/bscottnz/todo',
    image:
      'https://placehold.co/920x560/134e4a/2dd4bf/png?font=raleway&text=TO-DO+App',
    panel: '#3b18cc',
    reverse: true,
    type: 'E-commerce',
  },
]

const FILTERS = ['All', 'Marketing', 'E-commerce', 'Web App']

function ProjectLinks({ live, learn }) {
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
      <a
        href={live}
        target="_blank"
        rel="noreferrer"
        className="w-fit text-sm font-bold uppercase tracking-widest text-white underline decoration-portfolio-accent decoration-4 underline-offset-8 hover:text-portfolio-accent"
      >
        Live app
      </a>
      <a
        href={learn}
        target="_blank"
        rel="noreferrer"
        className="w-fit text-sm font-bold uppercase tracking-widest text-white underline decoration-portfolio-accent decoration-4 underline-offset-8 hover:text-portfolio-accent"
      >
        learn more
      </a>
    </div>
  )
}

function ProjectBlock({ project }) {
  const { title, tag, description, live, learn, image, panel, reverse } = project

  const textBlock = (
    <div className="flex flex-1 flex-col justify-center px-2 py-8 md:px-6 lg:max-w-xl">
      <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
        {title}
      </h3>
      <p className="mt-1 text-lg font-semibold text-white/85 md:text-2xl">{tag}</p>
      <p className="mt-4 text-base font-light leading-relaxed text-white/90 md:text-lg">
        {description}
      </p>
      <ProjectLinks live={live} learn={learn} />
    </div>
  )

  const visual = (
    <div className={`relative flex flex-1 items-center justify-center py-8 md:py-12`}>
      <div
        className="absolute aspect-[5/3] w-[92%] max-w-2xl translate-x-4 translate-y-6 md:translate-x-8 md:translate-y-10"
        style={{ backgroundColor: panel }}
        aria-hidden
      />
      <img
        src={image}
        alt={`${title} ${tag} preview`}
        loading="lazy"
        decoding="async"
        className="relative z-10 w-full max-w-2xl border border-white/10 shadow-2xl shadow-black/50"
      />
    </div>
  )

  return (
    <article className="border-b border-white/5 py-16 last:border-b-0 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center">
        {reverse ? (
          <>
            {textBlock}
            {visual}
          </>
        ) : (
          <>
            {visual}
            {textBlock}
          </>
        )}
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((project) => project.type === activeFilter),
    [activeFilter],
  )

  return (
    <section id="projects" className="scroll-mt-20 bg-portfolio-surface px-4 pt-8 pb-4 md:px-6">
      <div className="mx-auto max-w-6xl text-center">
        <SectionHeading>Projects</SectionHeading>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors md:text-sm ${
                activeFilter === filter
                  ? 'border-portfolio-accent bg-portfolio-accent text-white'
                  : 'border-white/20 text-white/80 hover:border-portfolio-accent hover:text-portfolio-accent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl">
        {visibleProjects.map((p) => (
          <ProjectBlock key={p.key} project={p} />
        ))}
      </div>
    </section>
  )
}
