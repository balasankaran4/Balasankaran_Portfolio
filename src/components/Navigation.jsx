import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X, Mail, TrainFront } from 'lucide-react'
import { profile } from '../content'

const links = [
  'Home',
  'About',
  'Skills',
  'Experience',
  'Projects',
  'Achievements',
  'Certifications',
  'Contact',
]
export const resumeUrl = '/resume/BALASANKARAN_Resume_new.pdf'

export function Resume() {
  return (
    <a className="button resume" download="BALASANKARAN_Resume_new.pdf" href={resumeUrl}>
      <Download size={18} />
      Download Resume
    </a>
  )
}
export function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="brand-mark" aria-hidden="true">
        B<span>S</span>
      </span>
      {profile.name}
    </a>
  )
}
export default function Navigation({ resume }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const header = useRef(null),
    toggle = useRef(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')]
    const update = () => {
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.36)
        .at(-1)?.id
      setActive(['community', 'education'].includes(current) ? 'certifications' : current || 'home')
      header.current.style.setProperty(
        '--progress',
        scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      )
    }
    const close = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
      if (e.type === 'pointerdown' && !header.current.contains(e.target)) setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])
  return (
    <header
      ref={header}
      className="nav"
      onClick={(e) => {
        if (e.target.closest('a')) setOpen(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="container nav-inner">
        <TrainFront className="nav-progress-train" aria-hidden="true" size={16} />
        <Brand />
        <button
          ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="links"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={'nav-links' + (open ? ' open' : '')} aria-label="Main">
          {links.map((label) => (
            <a
              key={label}
              aria-current={active === label.toLowerCase() ? 'location' : undefined}
              href={'#' + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
          {resume && <Resume />}
        </nav>
        {resume ? (
          <Resume />
        ) : (
          <a className="button primary contact-shortcut" href={'mailto:' + profile.email}>
            <Mail size={17} />
            Email Me
          </a>
        )}
      </div>
    </header>
  )
}
