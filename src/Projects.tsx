import { asset, variants } from './assets'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Maximize2, Minus, Plus, X, ZoomIn, ZoomOut } from 'lucide-react'
import { projects, type Project, type Task } from './data/profile'

type ChooseTask = (task: Task) => void

// Keep neutral detail and remap warm accents in screenshots to the studio palette.
const separateInk = `.26 .65 .09 0 0
                     1 -.7 -.3 0 0
                     0 0 0 0 0
                     0 0 0 1 0`

function PrintFilter() {
  return <svg className="absolute" width="0" height="0" aria-hidden="true">
    <defs>
      <filter id="studio-print" colorInterpolationFilters="sRGB">
        <feColorMatrix values={separateInk}/>
        <feColorMatrix values="1 .72 0 0 0
                               1 .16 0 0 0
                               1 .065 0 0 0
                               0 0 0 1 0"/>
      </filter>
      <filter id="terminal-print" colorInterpolationFilters="sRGB">
        <feColorMatrix values={separateInk}/>
        <feColorMatrix values="1 .68 0 0 0
                               1 -.43 0 0 0
                               1 -.58 0 0 0
                               0 0 0 1 0"/>
      </filter>
    </defs>
  </svg>
}

function Preview({ project }: { project: Project }) {
  const screen = <img className="screen" src={project.image} srcSet={project.srcSet}
    sizes="(max-width: 760px) 92vw, (max-width: 1440px) 54vw, 820px" loading="lazy" alt={project.alt} />
  if (project.id !== 'terminal') return screen
  return <div className="terminal-window">
    <div className="terminal-bar" aria-hidden="true">
      <b>Axoloti<span>.</span></b><span>Входящие</span><strong>Оператор на линии</strong>
    </div>
    {screen}
  </div>
}

function Phone({ name }: { name: string }) {
  return <div className="phone"><img loading="lazy" width="480" height="997" src={asset(`${name}-phone.webp`)} alt=""/></div>
}

function Artwork({ project }: { project: Project }) {
  switch (project.id) {
    case 'kitchen':
      return <>
        <img className="interior" src={asset('interior-1280.webp')} srcSet={variants('interior', [640, 1280])}
          sizes="90vw" loading="lazy" alt=""/>
        <div className="devices">
          <Preview project={project}/>
          <Phone name="kitchen"/>
        </div>
      </>
    case 'market':
      return <div className="devices">
        <Phone name="market"/>
        <Phone name="catalog"/>
      </div>
    case 'terminal':
      return <div className="devices"><Preview project={project}/></div>
  }
}

function ScrollLayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const scale = useTransform(scrollYProgress, [0, .5, 1], [1.035, 1, 1.035])
  return <div className="scroll-frame" ref={ref}>
    <motion.div className="scroll-layer" style={{ y, scale }}>{children}</motion.div>
  </div>
}

function CaseCard({ project, active, open, choose }: { project: Project, active: boolean, open: (trigger: HTMLButtonElement) => void, choose: ChooseTask }) {
  const artwork = <Artwork project={project}/>
  return <article className={`case ${project.id}`}>
    <div className="cover">
      {active ? <ScrollLayer>{artwork}</ScrollLayer> : artwork}
      <button className="enlarge" aria-label={`Увеличить превью ${project.title}`} aria-haspopup="dialog"
        onClick={event => open(event.currentTarget)}/>
    </div>
    <div className="caption">
      <div className="case-heading">
        <div>
          <span className="micro">{project.niche}<span> · {project.industry}</span></span>
          <h3>{project.title}</h3>
        </div>
        <div className="case-fact">
          <strong>{project.fact.value}</strong>{' '}{project.fact.unit}
        </div>
      </div>
      <div className="case-copy">
        <p>{project.description}</p>
        <p>{project.experience}</p>
      </div>
      <div className="case-actions">
        {project.link ? <>
          <a className="dark-button view-project" href={project.link} target="_blank" rel="noopener noreferrer"
            aria-label={`Открыть сайт «${project.title}» в новой вкладке`}>Открыть сайт <ArrowUpRight size={19}/></a>
          <button className="outline-button" aria-label={`Подробнее о проекте «${project.title}»`} aria-haspopup="dialog"
            onClick={event => open(event.currentTarget)}>Подробнее <Plus size={18}/></button>
        </> : <>
          <button className="dark-button view-project" aria-haspopup="dialog"
            onClick={event => open(event.currentTarget)}>Интерфейс <Maximize2 size={17}/></button>
          <a className="outline-button" href="#contact" onClick={() => choose(project.task)}>Обсудить бота <ArrowDown size={18}/></a>
        </>}
      </div>
    </div>
  </article>
}

function Details({ project, close, choose }: { project: Project, close: () => void, choose: ChooseTask }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="case-name" data-lenis-prevent
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="sheet">
      <div className="sheet-head flex items-center justify-between">
        <h2 id="case-name">{project.title}</h2>
        <button className="close" aria-label="Закрыть" onClick={close}><X /></button>
      </div>
      <div className={`detail-art ${project.id}`} data-zoom={zoom} id="project-image"
        tabIndex={zoom ? 0 : undefined}><Preview project={project}/></div>
      {project.id === 'terminal' && <button className="zoom" aria-controls="project-image" aria-pressed={zoom}
        onClick={() => setZoom(!zoom)}>
        {zoom ? <><ZoomOut size={18}/>Показать целиком</> : <><ZoomIn size={18}/>Увеличить скриншот</>}
      </button>}
      <div className="detail-text">
        <h3>{project.detail.heading}</h3>
        <p>{project.detail.design}</p>
        <p>{project.detail.feature}</p>
        <a className="dark-button" onClick={() => { choose(project.task); close() }} href="#contact">
          Обсудить похожий проект <ArrowUpRight size={19}/>
        </a>
      </div>
    </div>
  </dialog>
}

export function Projects({ active, choose }: { active: boolean, choose: ChooseTask }) {
  const [expanded, setExpanded] = useState(false)
  const reduced = useReducedMotion()
  const [selected, select] = useState<Project | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    select(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  const renderCard = (project: Project) => <CaseCard key={project.id} project={project} active={active} choose={choose}
    open={button => { trigger.current = button; select(project) }}/>
  return <section className="wrap projects" id="projects" aria-labelledby="projects-title">
    <PrintFilter/>
    <h2 id="projects-title"><span className="project-prefix">Избранные </span>проекты<sup className="micro">({String(projects.length).padStart(2, '0')})</sup></h2>
    <div className="gallery">
      {projects.slice(0, 2).map(renderCard)}
      {projects.length > 2 && <div className="project-toggle"><button className="outline-button more-projects" aria-controls="extra-projects" aria-expanded={expanded}
        onClick={event => {
          if (!expanded) {
            const button = event.currentTarget
            requestAnimationFrame(() => button.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' }))
          }
          setExpanded(!expanded)
        }}>
        {expanded ? <><Minus aria-hidden="true"/>Свернуть проекты</> : <><Plus aria-hidden="true"/>Показать ещё проекты</>}
      </button></div>}
      <div id="extra-projects" inert={!expanded}>
        <AnimatePresence initial={false}>
          {expanded && <motion.div key="additional" initial={{ opacity: 0, y: reduced ? 0 : -14 }}
            animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8, transition: { duration: reduced ? 0 : .18 } }}
            transition={{ duration: reduced ? 0 : .32, ease: [.22, 1, .36, 1] }}>
            {projects.slice(2).map(renderCard)}
          </motion.div>}
        </AnimatePresence>
      </div>
    </div>
    {selected && <Details project={selected} choose={choose} close={close}/>}
  </section>
}
