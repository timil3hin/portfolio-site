import { useEffect, useRef } from 'react'

const COLORS = ['#5b8cff', '#e31b6d', '#ffffff22', '#5b8cff88', '#e31b6d66']

export function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const dots = []
    const n = 120

    function resize() {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function initDots() {
      dots.length = 0
      const w = window.innerWidth
      const h = window.innerHeight
      for (let i = 0; i < n; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.2 + 0.3,
          c: COLORS[(Math.random() * COLORS.length) | 0],
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
        })
      }
    }

    function draw() {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        ctx.beginPath()
        ctx.fillStyle = d.c
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > w) d.vx *= -1
        if (d.y < 0 || d.y > h) d.vy *= -1
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    initDots()
    draw()

    const onResize = () => {
      resize()
      initDots()
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  )
}
