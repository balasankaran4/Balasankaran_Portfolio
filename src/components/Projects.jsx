import { useState, useRef, useEffect } from 'react'
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  List,
  GalleryHorizontal,
  ExternalLink,
  X,
} from 'lucide-react'
import { projects } from '../content'
import ProjectArt from './ProjectArt'
import './projects.css'

const categories = [
  'All Projects',
  'Artificial Intelligence',
  'Software Development',
  'Unity & AR/VR',
  '3D Simulation',
  'Web Development',
]
const modes = [
  ['Grid', LayoutGrid],
  ['Slider', GalleryHorizontal],
  ['List', List],
]
function Tags({ item }) {
  return (
    <div className="tag-list">
      {item.tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  )
}
function ProjectLinks({ item }) {
  return [
    ['Visit Project', item.demo],
    ['Explanation Video', item.video],
    ['ML Colab Notebook', item.notebook],
    ['Publication', item.link],
    ['GitHub repository', item.repository],
    ['v1.0 release', item.release],
  ].filter(([, url]) => url).map(([label, url]) => (
      <a key={url} href={url} target="_blank" rel="noreferrer">
        {label} <ExternalLink size={16} />
      </a>
  ))
}
function Details({ item, close }) {
  const ref = useRef()
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className="project-modal"
      aria-labelledby="modal-title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <button className="modal-close" aria-label="Close project details" onClick={close}>
          <X />
        </button>
        <ProjectArt type={item.visual} />
        <div className="modal-content">
          <div className="eyebrow">{item.categories.join(' / ')}</div>
          <h2 id="modal-title">{item.title}</h2>
          {item.status && <b>{item.status}</b>}
          <p>{item.description}</p>
          <Tags item={item} />
          <ProjectLinks item={item} />
        </div>
      </div>
    </dialog>
  )
}
export default function Projects() {
  const [filter, setFilter] = useState(categories[0])
  const [mode, setMode] = useState('Grid')
  const [index, setIndex] = useState(0)
  const [modal, setModal] = useState(null)
  const touch = useRef()
  const shown = projects.filter((p) => filter === categories[0] || p.categories.includes(filter))
  const slider = mode === 'Slider'
  const move = (n) => setIndex((i) => (i + n + shown.length) % shown.length)
  return (
    <section className="section projects" id="projects">
      <div className="section-kicker">
        <span>04 / SELECTED WORK</span>
        <i />
      </div>
      <div className="projects-head">
        <div>
          <h2>
            Featured <em>Projects</em>
          </h2>
          <p>
            A collection of my work in artificial intelligence, software development, Unity and immersive
            technology.
          </p>
        </div>
        <div className="view-switch" role="group" aria-label="Project view">
          {modes.map(([name, Icon]) => (
            <button
              key={name}
              aria-pressed={mode === name}
              onClick={() => {
                setMode(name)
                setIndex(0)
              }}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </div>
        <div className="filter-row" role="group" aria-label="Project category">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => {
                setFilter(c)
                setIndex(0)
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      {slider && (
        <div className="slider-controls">
          <button aria-label="Previous project" disabled={shown.length === 1} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {index + 1} / {shown.length}
          </span>
          <button aria-label="Next project" disabled={shown.length === 1} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
      <div
        className={'project-grid ' + mode.toLowerCase() + '-view'}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current
          if (slider && Math.abs(dx) > 60) move(dx < 0 ? 1 : -1)
        }}
      >
        {(slider ? [shown[index]] : shown).map((item) => (
          <article className="project-card" key={item.visual}>
            <ProjectArt type={item.visual} />
            <div className="project-content">
              <h3>{item.title}</h3>
              <Tags item={item} />
              <div className="project-bottom">
                <button
                  className="project-open"
                  aria-label={'View details for ' + item.title}
                  onClick={() => setModal(item)}
                >
                  View Details <ArrowUpRight size={18} />
                </button>
                <ProjectLinks item={item} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-end" aria-live="polite">
        {shown.length} of {projects.length} projects
      </div>
      {modal && <Details item={modal} close={() => setModal(null)} />}
    </section>
  )
}
