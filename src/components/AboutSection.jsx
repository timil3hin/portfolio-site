import { SectionHeading } from './SectionHeading'

function ProfileIcon() {
  return (
    <svg
      className="mx-auto mb-10 h-28 w-28 md:h-36 md:w-36"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="profileGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5b8cff" />
          <stop offset="100%" stopColor="#e31b6d" />
        </linearGradient>
      </defs>
      <path
        d="M60 68c12 0 22-10 22-22S72 24 60 24 38 34 38 46s10 22 22 22zm0 8c-18 0-34 9-34 22v6h68v-6c0-13-16-22-34-22z"
        stroke="url(#profileGrad)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-portfolio-surface px-6 py-24 text-center md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading>About</SectionHeading>
        <ProfileIcon />
        <p className="text-base font-light leading-relaxed text-white/95 md:text-lg">
          Fully committed to the philosophy of life-long learning, I&apos;m a full stack developer
          with a deep passion for JavaScript, React and all things web development. The unique
          combination of creativity, logic, technology and never running out of new things to
          discover, drives my excitement and passion for web development. When I&apos;m not at my
          computer I like to spend my time reading, keeping fit and playing guitar.
        </p>
      </div>
    </section>
  )
}
