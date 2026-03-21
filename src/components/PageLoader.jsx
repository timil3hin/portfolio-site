/**
 * Full-screen loader — same role as Robb’s `.loading` overlay: blocks the hero
 * until the page is ready, then fades out while the stripe “wipe” + portrait run.
 */
export function PageLoader({ exiting }) {
  return (
    <div
      className={`page-loader fixed inset-0 z-[100] flex items-center justify-center bg-portfolio-bg transition-[opacity,visibility] duration-500 ease-out ${
        exiting ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100'
      }`}
      aria-hidden={exiting}
    >
      <div className="loader-dots flex gap-2" aria-hidden>
        <span className="loader-dot" />
        <span className="loader-dot" />
        <span className="loader-dot" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  )
}
