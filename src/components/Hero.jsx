import { Particles } from './Particles'
import { PortraitRig } from './PortraitRig'

function HeroPortrait() {
  return (
    <div className="relative h-44 w-44 md:h-52 md:w-52">
      <div
        className="hero-hatch absolute inset-0 rounded-sm opacity-90"
        style={{ transform: 'translate(12px, 14px)' }}
        aria-hidden
      />
      <PortraitRig revealed className="hero-head-bounce relative z-10 h-full w-full drop-shadow-lg" />
    </div>
  )
}

function ScrollCue() {
  return (
    <a
      href="#about"
      className="group mt-14 flex flex-col items-center gap-3 text-white/40 transition-colors hover:text-white/70"
    >
      <span
        className="text-[10px] font-medium uppercase tracking-[0.65em] md:text-[11px]"
        style={{ fontFamily: 'var(--font-raleway)' }}
      >
        Scroll
      </span>
      <span
        className="block h-20 w-px origin-top bg-gradient-to-b from-portfolio-accent via-[#5b8cff] to-transparent motion-safe:animate-[scroll-line_2.4s_ease-in-out_infinite]"
        aria-hidden
      />
    </a>
  )
}

export function Hero({ reveal }) {
  return (
    <section
      id="home"
      className={`relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-portfolio-bg px-6 pt-28 pb-12 text-center md:pt-24 md:pb-16 ${reveal ? 'hero--revealed' : ''}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.45]">
        <Particles />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <div className="mb-2 w-full max-w-2xl">
          <div className="hero-stripe">
            <div className="hero-hatch absolute inset-0 opacity-90" aria-hidden />
            <div className="hero-mask hero-mask-l" aria-hidden />
            <div className="hero-mask hero-mask-r" aria-hidden />
          </div>
          <div className="hero-avatar-intro">
            <HeroPortrait />
          </div>
        </div>

        <div className="hero-intro-copy flex flex-col items-center">
          <h1 className="font-display text-[2.65rem] leading-[1.08] font-normal tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="block font-normal">Hi, my</span>
            <span className="mt-1 block">
              name is{' '}
              <strong className="font-semibold text-white">Timilehin</strong>
              <span className="font-semibold text-[#7dd3fc]">.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-white/85 md:text-xl">
            I&apos;m a <strong className="font-semibold text-white">full stack web developer</strong> — I
            build interfaces, APIs, and the glue between them.
          </p>

          <ScrollCue />

          <a
            href="#projects"
            className="mt-12 inline-flex items-center gap-2 border-2 border-portfolio-accent px-8 py-3 text-sm font-normal tracking-wide text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white md:mt-14 md:text-base"
          >
            View my work
            <span className="text-lg leading-none" aria-hidden>
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
