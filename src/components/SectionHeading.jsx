export function SectionHeading({ children }) {
  return (
    <h2 className="relative mb-12 inline-block text-center text-4xl font-bold text-white md:text-5xl">
      <span className="relative z-10 px-1">{children}</span>
      <span
        className="absolute bottom-1 left-0 z-0 h-3 w-full bg-portfolio-accent md:bottom-2 md:h-4"
        aria-hidden
      />
    </h2>
  )
}
