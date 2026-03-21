import { createElement } from 'react'
import {
  SiCss,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSass,
} from 'react-icons/si'

const SKILLS = [
  { name: 'HTML', Icon: SiHtml5, border: 'border-[#e34f26]', color: '#e34f26' },
  { name: 'REACT', Icon: SiReact, border: 'border-[#61dafb]', color: '#61dafb' },
  { name: 'EXPRESS.JS', Icon: SiExpress, border: 'border-white/70', color: '#fff' },
  { name: 'JAVASCRIPT', Icon: SiJavascript, border: 'border-[#f7df1e]', color: '#f7df1e' },
  { name: 'CSS', Icon: SiCss, border: 'border-[#264de4]', color: '#264de4' },
  { name: 'MONGODB', Icon: SiMongodb, border: 'border-[#47a248]', color: '#47a248' },
  { name: 'GIT', Icon: SiGit, border: 'border-[#f05032]', color: '#f05032' },
  { name: 'SASS', Icon: SiSass, border: 'border-[#cf649a]', color: '#cf649a' },
  { name: 'NEXT.JS', Icon: SiNextdotjs, border: 'border-white', color: '#fff' },
  { name: 'NODE.JS', Icon: SiNodedotjs, border: 'border-[#539e43]', color: '#539e43' },
]

export function SkillsGrid() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 pb-24 sm:grid-cols-3 md:grid-cols-5 md:gap-5">
      {SKILLS.map(({ name, Icon, border, color }) => (
        <div
          key={name}
          className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 ${border} bg-portfolio-surface px-4 py-8 transition-transform hover:scale-[1.02]`}
        >
          {createElement(Icon, {
            className: 'h-12 w-12 md:h-14 md:w-14',
            style: { color },
            'aria-hidden': true,
          })}
          <span className="text-center text-xs font-bold tracking-wide text-white md:text-sm">
            {name}
          </span>
        </div>
      ))}
    </div>
  )
}
