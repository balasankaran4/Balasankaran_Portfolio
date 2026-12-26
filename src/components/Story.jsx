import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, BrainCircuit, CodeXml, Box, Mail, Mouse, ChevronsDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { scenes, profile } from '../content'
import { Resume } from './Navigation'
import { useMedia } from '../useMedia'
import './story.css'

gsap.registerPlugin(ScrollTrigger)
let available
function hasWebGL() {
  if (available === undefined) {
    const ctx = document.createElement('canvas').getContext('webgl2')
    available = Boolean(ctx)
    ctx?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return available
}
const Orb = lazy(() => import('./Orb'))
const labels = [
  'Introduction',
  'Artificial Intelligence',
  'Software Engineering',
  'Immersive Technology',
]
const badges = [
  [BrainCircuit, 'AI & Machine Learning', 'Python • Intelligent Systems'],
  [CodeXml, 'Software Development', 'React • Node.js • Java'],
  [Box, 'Unity AR/VR', 'C# • AR Foundation'],
]
const positions = [0, 0.3, 0.62, 0.95]

class VisualBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Intro({ resume }) {
  return (
    <>
      <div className="availability">
        <i />
        Available for opportunities
      </div>
      <p className="hello">Hello, I'm</p>
      <h1>{profile.name}</h1>
      <p className="hero-role">
        AI Solutions &amp;
        <br />
        Software Developer
      </p>
      <p className="hero-desc">
        I transform ideas into intelligent digital experiences by blending Artificial Intelligence, modern software development, and immersive Unity AR/VR technologies to solve real-world challenges.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="button primary">
          Explore My Work <ArrowRight size={18} />
        </a>
        {resume && <Resume />}
        <a href="#contact" className="button quiet">
          <Mail size={18} />
          Contact Me
        </a>
      </div>
      <div className="hero-social">
        <a href={profile.github} target="_blank" rel="noreferrer">
          <FaGithub /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <FaLinkedin /> LinkedIn
        </a>
        <a href={profile.leetcode} target="_blank" rel="noreferrer">
          <SiLeetcode /> LeetCode
        </a>
        <a href={'mailto:' + profile.email}>
          <Mail /> Email
        </a>
      </div>
    </>
  )
}
function Atmosphere() {
  return (
    <svg className="atmosphere" aria-hidden="true" viewBox="0 0 1500 800" preserveAspectRatio="none">
      <defs>
        <linearGradient id="wave">
          <stop stopColor="#168bff" stopOpacity=".1" />
          <stop offset=".6" stopColor="#36cfff" />
          <stop offset="1" stopColor="#9851ff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 20 }, (_, i) => (
        <path
          key={i}
          d={
            'M-20 ' +
            (590 + i * 7) +
            ' Q380 ' +
            (880 - i * 3) +
            ' 825 ' +
            (727 + i * 2) +
            ' T1540 ' +
            (630 - i * 6)
          }
          fill="none"
          stroke="url(#wave)"
          strokeOpacity={i % 6 ? 0.09 : 0.28}
        />
      ))}
      {Array.from({ length: 145 }, (_, i) => {
        const x = (i * 877) % 1500,
          y = (i * i * 33.7) % 800
        return (
          <g key={i} opacity={0.16 + (i % 4) * 0.1}>
            <circle cx={x} cy={y} r={i % 6 ? 0.85 : 1.9} fill="#81ceff" />
            {i % 9 === 0 && (
              <path
                d={'M' + x + ' ' + y + 'l53 29 68 -49'}
                stroke="#6198ef"
                strokeOpacity=".38"
                fill="none"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
export default function Story({ resume, reduced }) {
  const compact = useMedia('(max-width: 940px), (max-height: 679px)')
  const animated = !compact && !reduced
  const root = useRef(),
    model = useRef({ position: 0 }),
    [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)
  const [ready, setReady] = useState(false)
  const [supported, setSupported] = useState(hasWebGL)
  useEffect(() => {
    let intersect = true
    const update = () => setVisible(intersect && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      intersect = entry.isIntersecting
      update()
    })
    observer.observe(root.current.querySelector('.hero-visual'))
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  useLayoutEffect(() => {
    const state = model.current
    if (!animated) {
      state.position = 0
      return
    }
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.scene-copy')
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.22,
          invalidateOnRefresh: true,
        },
      })
      let last = 0
      timeline.to(
        state,
        {
          position: 3.2,
          ease: 'none',
          duration: 3.2,
          onUpdate() {
            const current = Math.min(3, Math.floor(state.position + 0.5))
            if (current !== last) {
              setActive(current)
              last = current
            }
          },
        },
        0,
      )
      panels.forEach((panel, i) => {
        if (i)
          timeline.fromTo(
            panel,
            { autoAlpha: 0, z: -430, y: 32, rotationY: 7 },
            { autoAlpha: 1, z: 0, y: 0, rotationY: 0, duration: 0.32, ease: 'power2.out' },
            i - 0.5,
          )
        if (i < 3)
          timeline.to(
            panel,
            { autoAlpha: 0, z: 230, y: -20, rotationY: -5, duration: 0.28, ease: 'power1.in' },
            i + 0.22,
          )
      })
      timeline.to('.badges', { autoAlpha: 0, duration: 0.22 }, 0.15)
    }, root)
    return () => {
      ctx.revert()
      setActive(0)
    }
  }, [animated])
  function go(i) {
    if (i === 4) {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' })
      return
    }
    const el = root.current
    window.scrollTo({
      top: el.offsetTop + (el.offsetHeight - innerHeight) * positions[i],
      behavior: 'smooth',
    })
  }
  return (
    <section
      id="home"
      ref={root}
      aria-label="Introduction"
      className={'hero ' + (animated ? 'cinematic' : 'flow')}
    >
      <div className="stage">
        <Atmosphere />
        <div className="container hero-inner">
          {scenes.map((scene, i) => (
            <article
              key={scene.kind}
              className={'scene-copy ' + (i ? 'topic' : 'hero-copy')}
              inert={animated && active !== i}
              aria-hidden={animated && active !== i}
            >
              {i === 0 ? (
                <Intro resume={resume} />
              ) : (
                <>
                  <div className="eyebrow">
                    0{i + 1} / {labels[i]}
                  </div>
                  <h2>{scene.title}</h2>
                  <p>{scene.body}</p>
                  {!animated && i === 3 && <div className="sphere-preview" aria-hidden="true"><div className="fallback" /></div>}
                  <div className="chip-row">
                    {scene.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </>
              )}
            </article>
          ))}
          <div className="hero-visual" aria-hidden="true">
            {active !== 0 && (!supported || !ready || reduced) && <div className="fallback" />}
            {supported && !reduced && (
              <VisualBoundary>
                <Suspense fallback={null}>
                  <Orb
                    model={model}
                    visible={visible}
                    compact={compact}
                    setReady={setReady}
                    setSupported={setSupported}
                  />
                </Suspense>
              </VisualBoundary>
            )}
            <div className={reduced ? 'badges' : 'badges badges-animated'}>
              <img src="/images/profile.png" alt="" className="portrait" />
              {badges.map(([Icon, name, stack]) => (
                <div className="hero-badge" key={name}>
                  <Icon />
                  <div>
                    <b>{name}</b>
                    <small>{stack}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {animated && (
          <>
            <nav aria-label="Story scenes" className="scene-nav">
              {labels.map((label, i) => (
                <button
                  key={label}
                  aria-label={label}
                  aria-current={active === i ? 'step' : undefined}
                  onClick={() => go(i)}
                >
                  <span>{label}</span>
                  <i />
                </button>
              ))}
            </nav>
            <div className="story-controls container">
              <div className="scene-count">
                0{active + 1}
                <i />
                04
              </div>
              <button onClick={() => go(active + 1)}>
                <Mouse size={19} />
                Scroll to explore
              </button>
              <a href="#about">
                Skip animation <ChevronsDown size={17} />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
