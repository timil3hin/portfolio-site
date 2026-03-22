import { useEffect, useState } from 'react'

const SECTION_IDS: string[] = [
  'home',
  'about',
  'services',
  'process',
  'projects',
  'results',
  'pricing',
  'faq',
  'contact',
]

export function useActiveSection(): string {
  const [activeId, setActiveId] = useState<string>('home')

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (!elements.length) return

    const onScroll = () => {
      if (window.scrollY < 100) setActiveId('home')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.15, 0.35, 0.55] }
    )

    for (const el of elements) observer.observe(el)
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return activeId
}
