import { useEffect, useMemo, useRef } from 'react'
import styles from './PortraitRig.module.css'

const LAYERS = [
  'skull',
  'hair',
  'ears',
  'brows',
  'eyes',
  'glasses',
  'nose',
  'mouth',
  'stubble',
  'neck',
  'shoulders',
]

export function PortraitRig({ revealed, className = '' }) {
  const svgRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const handleMouseMove = (e) => {
      if (!revealed) return
      const rect = svg.getBoundingClientRect()
      const ox = ((e.clientX - rect.left) / rect.width - 0.5) * 5
      const oy = ((e.clientY - rect.top) / rect.height - 0.5) * 4
      svg.querySelectorAll('.pupil').forEach((p) => {
        p.setAttribute('transform', `translate(${ox},${oy})`)
      })
    }

    const handleMouseLeave = () => {
      svg.querySelectorAll('.pupil').forEach((p) => p.removeAttribute('transform'))
    }

    svg.addEventListener('mousemove', handleMouseMove)
    svg.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      svg.removeEventListener('mousemove', handleMouseMove)
      svg.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [revealed])

  const visibleLayers = useMemo(() => (revealed ? new Set(LAYERS) : new Set()), [revealed])

  const layerClass = (name) =>
    [styles.layer, styles[name], visibleLayers.has(name) ? styles.visible : ''].join(' ').trim()

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 320 450"
      width="300"
      xmlns="http://www.w3.org/2000/svg"
      className={`${styles.svg} ${className}`}
      aria-label="Illustrated portrait"
      role="img"
    >
      <g className={layerClass('shoulders')}>
        <path
          d="M25 450 Q28 368 82 350 Q112 340 160 338 Q208 340 238 350 Q292 368 295 450Z"
          fill="#7BC8C8"
        />
        <path
          d="M25 450 Q28 368 82 350 Q112 340 160 338 Q208 340 238 350 Q292 368 295 450Z"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M140 340 Q150 356 160 362" fill="none" stroke="#5a3fa0" strokeWidth="2" strokeLinecap="round" />
        <path d="M180 340 Q170 356 160 362" fill="none" stroke="#5a3fa0" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g className={layerClass('neck')}>
        <path
          d="M133 312 Q128 338 132 344 Q146 352 160 352 Q174 352 188 344 Q192 338 187 312Z"
          fill="#5c3318"
        />
        <path
          d="M133 312 Q128 338 132 344 Q146 352 160 352 Q174 352 188 344 Q192 338 187 312Z"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className={layerClass('skull')}>
        <path
          d="M86 188 Q82 108 160 96 Q238 108 234 188 L230 288 Q226 326 200 332 Q182 340 160 340 Q138 340 120 332 Q94 326 90 288 Z"
          fill="#7a4020"
        />
        <path
          d="M86 188 Q82 108 160 96 Q238 108 234 188 L230 288 Q226 326 200 332 Q182 340 160 340 Q138 340 120 332 Q94 326 90 288 Z"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M130 105 Q160 98 190 105 Q175 112 160 112 Q145 112 130 105Z" fill="#9a5828" opacity="0.4" />
        <path d="M92 240 Q96 258 102 268" fill="none" stroke="#9a5828" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M228 240 Q224 258 218 268" fill="none" stroke="#9a5828" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      <g className={layerClass('ears')}>
        <path d="M86 208 Q68 212 66 230 Q64 248 74 256 Q82 262 90 256" fill="#6a3818" />
        <path
          d="M86 208 Q68 212 66 230 Q64 248 74 256 Q82 262 90 256"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M78 218 Q72 230 74 244 Q76 250 80 252" fill="none" stroke="#5a3fa0" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
        <path d="M234 208 Q252 212 254 230 Q256 248 246 256 Q238 262 230 256" fill="#6a3818" />
        <path
          d="M234 208 Q252 212 254 230 Q256 248 246 256 Q238 262 230 256"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M242 218 Q248 230 246 244 Q244 250 240 252" fill="none" stroke="#5a3fa0" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      </g>

      <g className={layerClass('hair')}>
        <path
          d="M86 185 Q82 128 100 106 Q120 82 160 78 Q200 82 220 106 Q238 128 234 185 Q218 158 200 148 Q182 138 160 136 Q138 138 120 148 Q102 158 86 185Z"
          fill="#7BC8C8"
        />
        <path
          d="M86 185 Q82 128 100 106 Q120 82 160 78 Q200 82 220 106 Q238 128 234 185"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M86 185 Q100 162 120 154" fill="none" stroke="#5a3fa0" strokeWidth="2" strokeLinecap="round" />
        <path d="M234 185 Q220 162 200 154" fill="none" stroke="#5a3fa0" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g className={layerClass('brows')}>
        <path d="M102 198 Q116 190 138 193" fill="none" stroke="#5a3fa0" strokeWidth="5" strokeLinecap="round" />
        <path d="M103 199 Q116 192 137 194" fill="none" stroke="#7BC8C8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
        <path d="M182 193 Q204 190 218 198" fill="none" stroke="#5a3fa0" strokeWidth="5" strokeLinecap="round" />
        <path d="M183 194 Q204 191 217 199" fill="none" stroke="#7BC8C8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      </g>

      <g className={layerClass('eyes')}>
        <path d="M106 226 Q118 216 142 222 Q130 234 106 226Z" fill="white" />
        <circle cx="124" cy="223" r="8" fill="#d4e8e8" />
        <circle className="pupil" cx="125" cy="222" r="4" fill="#2a1a0a" />
        <circle cx="127" cy="220" r="1.8" fill="white" />
        <path d="M106 226 Q118 214 142 222" fill="none" stroke="#5a3fa0" strokeWidth="2.2" strokeLinecap="round" />

        <path d="M178 222 Q202 216 214 226 Q190 234 178 222Z" fill="white" />
        <circle cx="196" cy="223" r="8" fill="#d4e8e8" />
        <circle className="pupil" cx="197" cy="222" r="4" fill="#2a1a0a" />
        <circle cx="199" cy="220" r="1.8" fill="white" />
        <path d="M178 222 Q202 214 214 226" fill="none" stroke="#5a3fa0" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g className={layerClass('glasses')}>
        <rect x="100" y="210" width="56" height="34" rx="8" fill="none" stroke="#5a3fa0" strokeWidth="2.5" />
        <rect x="164" y="210" width="56" height="34" rx="8" fill="none" stroke="#5a3fa0" strokeWidth="2.5" />
        <path d="M156 227 Q160 224 164 227" fill="none" stroke="#5a3fa0" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g className={layerClass('nose')}>
        <path
          d="M150 248 Q144 266 138 278 Q140 288 152 292 Q160 294 168 292 Q180 288 182 278 Q176 266 170 248"
          fill="none"
          stroke="#5a3fa0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <g className={layerClass('mouth')}>
        <path d="M130 302 Q140 295 152 299 Q160 302 168 299 Q180 295 190 302" fill="none" stroke="#5a3fa0" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M130 302 Q144 318 160 320 Q176 318 190 302" fill="none" stroke="#5a3fa0" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      <g className={layerClass('stubble')}>
        <line x1="136" y1="324" x2="139" y2="324" stroke="#5a3fa0" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
        <line x1="145" y1="327" x2="148" y2="327" stroke="#5a3fa0" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
        <line x1="154" y1="329" x2="157" y2="329" stroke="#5a3fa0" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
        <line x1="163" y1="330" x2="166" y2="330" stroke="#5a3fa0" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
      </g>
    </svg>
  )
}
