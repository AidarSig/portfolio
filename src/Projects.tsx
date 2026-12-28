import { asset, variants } from './assets'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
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
  return <img className="screen" src={project.image} srcSet={project.srcSet}
    sizes="(max-width: 760px) 92vw, (max-width: 1440px) 54vw, 820px" loading="lazy" alt={project.alt} />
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

function CaseCard({ project, active, open }: { project: Project, active: boolean, open: (trigger: HTMLButtonElement) => void }) {
  const artwork = <Artwork project={project}/>
  return <article className={`case ${project.id}`}>
    <div className="cover">
      {active ? <ScrollLayer>{artwork}</ScrollLayer> : artwork}
      <button className="enlarge" aria-label={`Увеличить превью ${project.title}`} aria-haspopup="dialog"
        onClick={event => open(event.currentTarget)}/>
    </div>
    <div className="caption">
      <span className="micro">{project.niche}</span>
      <h3>{project.title}</h3>
      <dl>
        <dt>Что сделано</dt><dd>{project.work}</dd>
        <dt>Результат</dt><dd>{project.result}</dd>
      </dl>
      {project.link
        ? <a className="view-project" href={project.link} target="_blank" rel="noopener noreferrer">Смотреть проект <ArrowUpRight/></a>
        : <button className="view-project" aria-haspopup="dialog" onClick={event => open(event.currentTarget)}>Смотреть проект <ArrowUpRight/></button>}
    </div>
  </article>
}

function Details({ project, close, choose }: { project: Project, close: () => void, choose: ChooseTask }) {
  const ref = useRef<HTMLDialogElement>(null)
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
      <div className={`detail-art ${project.id}`}><Preview project={project}/></div>
      <div className="detail-text">
        <p>{project.detail}</p>
        <a className="dark-button" onClick={() => { choose(project.task); close() }} href="#contact">
          Обсудить похожий проект <ArrowUpRight size={19}/>
        </a>
      </div>
    </div>
  </dialog>
}

export function Projects({ active, choose }: { active: boolean, choose: ChooseTask }) {
  const [selected, select] = useState<Project | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    select(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  return <section className="wrap projects" id="projects" aria-labelledby="projects-title">
    <PrintFilter/>
    <h2 id="projects-title"><span className="project-prefix">Избранные </span>проекты<sup className="micro">({String(projects.length).padStart(2, '0')})</sup></h2>
    <div className="gallery">
      {projects.map(project => <CaseCard key={project.id} project={project} active={active} open={button => { trigger.current = button; select(project) }}/>)}
    </div>
    {selected && <Details project={selected} choose={choose} close={close}/>}
  </section>
}
