import { asset, variants } from './assets'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

const follow = { stiffness: 105, damping: 17, mass: .85 }
type StageProps = {
  area: RefObject<HTMLElement | null>
  active: boolean
  reduced: boolean
}

export function MascotStage({ area, active, reduced }: StageProps) {
  const character = useRef<HTMLButtonElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const [paused, setPaused] = useState(false)
  const visible = useInView(character)
  const awake = visible && !reduced && !paused
  const dx = useSpring(0, follow), dy = useSpring(0, follow)
  const pose = {
    transformPerspective: 1050,
    x: useTransform(dx, [-1, 1], [-27, 27]),
    y: useTransform(dy, [-1, 1], [-17, 17]),
    rotateX: useTransform(dy, [-1, 1], [10, -10]),
    rotateY: useTransform(dx, [-1, 1], [-14, 14]),
    rotateZ: useTransform(dy, [-1, 1], [3, -3]),
  }
  const position = useTransform(() => {
    const signed = (n: number) => (n < 0 ? '−' : '+') + String(Math.round(Math.abs(n)*100)).padStart(3, '0')
    return 'X ' + signed(dx.get()) + '   Y ' + signed(-dy.get())
  })

  useEffect(() => {
    const hero = area.current
    if (!awake) image.current?.getAnimations().forEach(animation => animation.cancel())
    if (!hero || !active || !awake) {
      dx.jump(0)
      dy.jump(0)
      return
    }

    // Only measure the stationary target, never the rotating image.
    const track = (event: PointerEvent) => {
      if (!character.current || event.pointerType !== 'mouse') return
      const box = character.current.getBoundingClientRect()
      dx.set(Math.tanh((event.clientX - box.left - box.width * .4) / box.width))
      dy.set(Math.tanh((event.clientY - box.top - box.height * .5) / (box.height * .65)))
    }
    const rest = () => { dx.set(0); dy.set(0) }
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerleave', rest)
    hero.addEventListener('pointercancel', rest)
    return () => {
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', rest)
      hero.removeEventListener('pointercancel', rest)
    }
  }, [awake, active, area, dx, dy])

  const nod = (pressed: boolean) => {
    if (!awake || !image.current) return
    const target = image.current
    const start = getComputedStyle(target).transform
    target.getAnimations().forEach(animation => animation.cancel())
    const easing = 'cubic-bezier(.36, 0, .32, 1)'
    target.animate([
      { transform: start, easing },
      { transform: pressed ? 'translateY(-13px) rotate(4deg)' : 'translateY(-7px) rotate(2deg)', offset: .38, easing },
      { transform: 'translateY(2px) rotate(-1deg)', offset: .72, easing },
      { transform: 'none' },
    ], { duration: pressed ? 570 : 490 })
  }

  return <div className="stage" data-awake={awake}>
    <span className="stage-title micro">Axoloti · {reduced ? 'Studio' : 'Interactive'}</span>
    <div className="guides" aria-hidden="true"><i/><i/><i/><i/></div>
    <button type="button" ref={character} className="character" disabled={reduced || paused}
      aria-label="Поприветствовать аксолотля"
      onPointerEnter={e => { if (active && e.pointerType === 'mouse') nod(false) }}
      onClick={() => nod(true)}>
      <motion.span className="tracking" style={active ? pose : undefined}>
        <span className="floating">
          <img ref={image} draggable="false" alt="" width="1200" height="961" fetchPriority="high"
            src={asset('axolotl-1200.webp')} srcSet={variants('axolotl', [600, 1200])}
            sizes="(max-width: 760px) 67vw, (max-width: 1600px) 36vw, 580px"/>
        </span>
      </motion.span>
    </button>
    {active && <motion.span className="coordinates" aria-hidden="true">{position}</motion.span>}
    {!reduced && <button className="playback" onClick={() => setPaused(!paused)}
      aria-label={paused ? 'Возобновить анимацию' : 'Приостановить анимацию'}>
      {paused ? <Play size={15} fill="currentColor"/> : <Pause size={15} fill="currentColor" />}
    </button>}
  </div>
}
