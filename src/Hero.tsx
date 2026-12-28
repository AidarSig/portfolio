import { useRef, type PointerEvent } from 'react'
import { motion, useSpring } from 'framer-motion'
import { profile } from './data/profile'
import { MascotStage } from './MascotStage'

export function Plane() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.87 3.18c-.54-.37-1.42-.11-2.32.24L2.41 10.1c-1.88.74-1.75 1.64-.24 2.11l4.42 1.38L17.1 6.96c.51-.31.98-.14.6.21l-8.5 7.7-.33 4.81c.49 0 .71-.22.98-.49l2.27-2.2 4.71 3.48c.87.48 1.51.23 1.73-.81l3.51-14.73c.19-.87.08-1.53-.2-1.75Z"/>
  </svg>
}

const magnet = { stiffness: 240, damping: 19, mass: .55 }

export function Hero({ active, reduced }: { active: boolean, reduced: boolean }) {
  const section = useRef<HTMLElement>(null)
  const x = useSpring(0, magnet), y = useSpring(0, magnet)
  function attract(event: PointerEvent<HTMLSpanElement>) {
    if (!active) return
    const box = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - box.left - box.width / 2) * .10)
    y.set((event.clientY - box.top - box.height / 2) * .26)
  }
  return <section className="wrap hero" ref={section} aria-labelledby="headline">
    <motion.div className="intro" initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, ease: [.22,1,.36,1] }}>
      <p className="byline">
        <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="4">
            <path d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2M26.6 5.4 5.4 26.6"/>
          </g>
        </svg>
        <span>{profile.name} <span>· основатель {profile.studio}</span></span>
      </p>
      <h1 id="headline">Создаю сайты<br className="wide-break"/> и <span className="whitespace-nowrap">AI-ботов</span> для<br className="wide-break"/> роста продаж<span>.</span></h1>
      <p className="summary">Лично веду проект от макета до запуска.</p>
      <span className="magnet" onPointerMove={attract} onPointerLeave={() => { x.set(0); y.set(0) }}>
        <motion.a className="cta" href={profile.telegram} target="_blank" rel="noopener noreferrer"
          style={active ? { x, y } : undefined}>
          Обсудить проект в Telegram <Plane/>
        </motion.a>
      </span>
    </motion.div>
    <MascotStage area={section} active={active} reduced={reduced}/>
  </section>
}
