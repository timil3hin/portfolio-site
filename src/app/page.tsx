'use client'

import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { AboutSection } from '@/components/AboutSection'
import { SkillsGrid } from '@/components/SkillsGrid'
import { ServicesSection } from '@/components/ServicesSection'
import { ProcessSection } from '@/components/ProcessSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ResultsSection } from '@/components/ResultsSection'
import { PricingSection } from '@/components/PricingSection'
import { FaqSection } from '@/components/FaqSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { PageLoader } from '@/components/PageLoader'
import { useActiveSection } from '@/hooks/useActiveSection'
import { WhatsAppFloating } from '@/components/WhatsAppFloating'
import { useState, useEffect } from 'react'

export default function Home() {
  const activeId = useActiveSection()
  const [revealHero, setRevealHero] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [showLoader, setShowLoader] = useState(
    () =>
      !(
        typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ),
  )
  const [loaderExiting, setLoaderExiting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const minMs = 780
    const started = performance.now()
    let revealTimeoutId: number
    let hideLoaderTimeoutId: number

    const runReveal = () => {
      const elapsed = performance.now() - started
      const wait = Math.max(0, minMs - elapsed)
      revealTimeoutId = window.setTimeout(() => {
        setRevealHero(true)
        setLoaderExiting(true)
        hideLoaderTimeoutId = window.setTimeout(() => setShowLoader(false), 520)
      }, wait)
    }

    if (document.readyState === 'complete') runReveal()
    else window.addEventListener('load', runReveal, { once: true })

    return () => {
      if (revealTimeoutId) window.clearTimeout(revealTimeoutId)
      if (hideLoaderTimeoutId) window.clearTimeout(hideLoaderTimeoutId)
      window.removeEventListener('load', runReveal)
    }
  }, [])

  return (
    <>
      {showLoader ? <PageLoader exiting={loaderExiting} /> : null}
      <Navbar activeId={activeId} />
      <main id="main-content">
        <Hero reveal={revealHero} />
        <AboutSection />
        <SkillsGrid />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <ResultsSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloating />
    </>
  )
}