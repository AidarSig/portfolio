import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import '@fontsource-variable/manrope'
import '@fontsource-variable/onest'
import 'lenis/dist/lenis.css'
import './styles.css'
import { About, CodeBenefits } from './Studio'
import { Contact } from './Contact'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Terms, Process, Services } from './Work'
import { profile, type Task } from './data/profile'

function useMedia(query: string) {
  const [matches, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => set(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

function Header() {
  const [open, toggle] = useState(false)
  return <header id="top" onKeyDown={e => { if (e.key === 'Escape') toggle(false) }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) toggle(false) }}>
    <div className="wrap flex items-center justify-between">
      <a className="logo" href="#top" onClick={() => toggle(false)}>{profile.studio}<span>.</span></a>
      <button className="menu-toggle round" aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open} aria-controls="nav" onClick={() => toggle(!open)}>{open ? <X/> : <Menu/>}</button>
      {open && <div className="menu-shade" aria-hidden="true" onPointerDown={() => toggle(false)}/>}
      <nav id="nav" className={open ? 'open' : ''} onClick={() => toggle(false)}>
        <a href="#projects">Проекты</a><a href="#about">О себе</a><a href="#services">Услуги</a><a href="#process">Процесс</a><a href="#terms">Условия</a>
      </nav>
      <a className="dark-button" href="#contact" onClick={() => toggle(false)}>Связаться <ArrowUpRight size={19}/></a>
    </div>
  </header>
}

function App() {
  const mobile = useMedia('(max-width: 760px)')
  const pointer = useMedia('(hover: hover) and (pointer: fine)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const active = !mobile && pointer && !reduced
  const [selected, setSelected] = useState<Task[]>([])
  const choose = (task: Task) => setSelected(current => current.includes(task) ? current : [...current, task])
  // On a direct link the browser can resolve the fragment before React mounts the section.
  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    let active = true
    // Cyrillic web fonts can reflow the sections above the destination.
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready
      if (active && location.hash === '#' + target.id && window.scrollY === 0) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
    }
  }, [])
  useEffect(() => {
    if (!active) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: .095, prevent: () => !!document.querySelector('dialog[open]') })
    return () => lenis.destroy()
  }, [active])
  return <MotionConfig reducedMotion="user">
    <Header/>
    <main>
      <Hero active={active} reduced={reduced}/>
      <Projects active={active} choose={choose}/>
      <About/>
      <Services choose={choose}/>
      <CodeBenefits/>
      <Process/>
      <Terms/>
    </main>
    <Contact selected={selected} setSelected={setSelected}/>
  </MotionConfig>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
