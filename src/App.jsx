import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  BookOpen,
  Orbit,
  CodeXml,
  BrainCircuit,
  Box,
  Database,
  Layers,
  GitBranch,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile, skillGroups, experiences, cropAdvisoryRepository, cropAdvisoryRelease } from './content'
import './style.css'
import Navigation, { Brand, Resume } from './components/Navigation'
import { useMedia } from './useMedia'
import Story from './components/Story'
import Projects from './components/Projects'
import SkillBadge from './components/SkillBadge'
import './sections.css'

const currentYear = new Date().getFullYear()
const assets = { resume: __HAS_RESUME__ }

function CertificateLink({ file, label }) {
  const url = `/images/certificates/${file}`
  return (
    <a className="certificate-link" href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>
      <img src={url} alt="" loading="lazy" />
    </a>
  )
}

function SkillIcon({ index }) {
  const Icon = [CodeXml, Layers, Database, BrainCircuit, Box, GitBranch][index]
  return <Icon size={28} />
}
function App() {
  const [motion, setMotion] = useState(() => localStorage.getItem('motion') === 'reduced')
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  const prefersReduced = useMedia('(prefers-reduced-motion: reduce)')
  const reduced = motion || prefersReduced
  function toggleMotion() {
    const distance = document.body.scrollHeight - scrollY
    localStorage.setItem('motion', motion ? 'full' : 'reduced')
    setMotion(!motion)
    requestAnimationFrame(() =>
      scrollTo({ top: document.body.scrollHeight - distance, behavior: 'instant' }),
    )
  }
  useEffect(() => {
    document.documentElement.classList.toggle('smooth', !reduced)
    if (reduced) return
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.animate(
            [
              { transform: 'translateY(18px)', opacity: 0.3 },
              { transform: 'none', opacity: 1 },
            ],
            { duration: 530, easing: 'ease-out' },
          )
          observer.unobserve(target)
        }
      }),
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [reduced])
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    await navigator.clipboard.writeText('10.1109/AIMLA67915.2026.11522553')
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation resume={assets.resume} />
      <main id="main" tabIndex={-1}>
        <Story reduced={reduced} {...assets} />
        <section className="section about" id="about">
          <div className="section-kicker reveal">
            <span>01 / ABOUT ME</span>
            <i />
          </div>
          <div className="about-layout">
            <div className="about-title reveal">
              <h2>
                Building
                <br />
                technology
                <br />
                <em>with purpose.</em>
              </h2>
              <div className="about-art" aria-hidden="true">
                <Orbit />
                <CodeXml />
                <BrainCircuit />
                <Box />
              </div>
            </div>
            <div className="about-content reveal">
              <p className="lead">
                I’m Balasankaran B, a Computer Science and Business Systems undergraduate at K.S.
                Rangasamy College of Technology, with an interest in AI, software development and
                immersive technologies.
              </p>
              <p>
                My work combines machine learning, full-stack development and Unity-based applications to
                solve practical problems. I’ve developed projects in smart agriculture, AI-assisted
                education, optical communication simulation and digital heritage preservation.
              </p>
              <p>
                Alongside technology, I actively participate in volunteering, student mentoring and
                community service.
              </p>
              <div className="facts">
                <span>
                  <b>Kallakurichi</b>
                  <small>Tamil Nadu, India</small>
                </span>
                <span>
                  <b>B.Tech CSBS</b>
                  <small>Expected 2028</small>
                </span>
                <span>
                  <b>8.27 / 10</b>
                  <small>CGPA</small>
                </span>
              </div>
              <div className="stats">
                {[
                  ['05', 'Core projects'],
                  ['02', 'Internships'],
                  ['01', 'IEEE publication'],
                  ['03', 'Certifications'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <strong>{v}</strong>
                    <small>{l}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="section skills" id="skills">
          <div className="section-kicker reveal">
            <span>02 / TECHNICAL EXPERTISE</span>
            <i />
          </div>
          <div className="section-heading reveal">
            <h2>
              Tools for turning
              <br />
              <em>curiosity into craft.</em>
            </h2>
            <p>
              A growing toolkit across intelligent systems, full-stack applications and spatial
              computing.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(([name, items], i) => (
              <article className="skill-group reveal" key={name}>
                <div className="skill-top">
                  <span>0{i + 1}</span>
                  <SkillIcon index={i} />
                </div>
                <h3>{name}</h3>
                <div className="skill-tags">
                  {items.map((x) => (
                    <SkillBadge key={x} name={x} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section experience" id="experience">
          <div className="section-kicker reveal">
            <span>03 / EXPERIENCE</span>
            <i />
          </div>
          <div className="section-heading reveal">
            <h2>
              Learning through
              <br />
              <em>real-world experience.</em>
            </h2>
            <p>Time spent close to the problem, the people and the process.</p>
          </div>
          <div className="timeline">
            {experiences.map((x, i) => (
              <article className="experience-item reveal" key={x.role}>
                <div className="timeline-mark">
                  <i />
                </div>
                <span className="exp-date">
                  0{i + 1} — {x.date}
                </span>
                <div className="exp-card">
                  <div>
                    <h3>{x.role}</h3>
                    <p className="org">{x.org}</p>
                    <p>{x.body}</p>
                    <div className="chip-row">
                      {x.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Projects />
        <section className="section research" id="research">
          <div className="section-kicker reveal">
            <span>05 / RESEARCH</span>
            <i />
          </div>
          <div className="research-layout reveal">
            <div>
              <p className="eyebrow">
                <i /> IEEE AIMLA 2026
              </p>
              <h2>
                Research that
                <br />
                meets the <em>field.</em>
              </h2>
              <p className="research-copy">
                A publication exploring a location-aware approach to smart crop advisory, bringing
                computer vision and geolocation into an agricultural context.
              </p>
              <div className="research-actions">
                <a
                  className="button primary"
                  href="https://doi.org/10.1109/AIMLA67915.2026.11522553"
                  target="_blank"
                  rel="noreferrer"
                >
                  View publication <ExternalLink size={15} />
                </a>
                <button className="button quiet" onClick={copy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}{' '}
                  {copied ? 'DOI copied' : 'Copy DOI'}
                </button>
                <a className="button quiet" href={cropAdvisoryRepository} target="_blank" rel="noreferrer">
                  GitHub repository <ExternalLink size={15} />
                </a>
                <a className="button quiet" href={cropAdvisoryRelease} target="_blank" rel="noreferrer">
                  v1.0 release <ExternalLink size={15} />
                </a>
              </div>
              <div className="research-actions">
                <CertificateLink file="aimla-presentation.jpg" label="Presentation certificate" />
                <CertificateLink file="aimla-participation.jpg" label="Participation certificate" />
              </div>
            </div>
            <div className="paper-visual">
              <div className="paper-top">
                <span>IEEE AIMLA 2026</span>
                <BookOpen />
              </div>
              <div className="paper-glyph">
                <span>ND</span>
                <i />
                <b>VI</b>
              </div>
              <h3>AR-Based Smart Crop Advisory System Using CNN and Geolocation Algorithms</h3>
              <div className="paper-foot">
                <span>DOI</span>
                <span>10.1109/AIMLA67915.2026.11522553</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section achievements" id="achievements">
          <div className="section-kicker reveal">
            <span>06 / ACHIEVEMENTS</span>
            <i />
          </div>
          <div className="section-heading reveal">
            <h2>
              Keep learning.
              <br />
              <em>Keep moving.</em>
            </h2>
            <p>Selected certifications and learning milestones.</p>
          </div>
          <div className="cert-list">
            {[
              ['01', 'Microsoft Certified: GitHub Copilot (GH-300)', 'Microsoft', 'November 2026'],
              [
                '02',
                'Oracle AI Agent Studio for Fusion Applications Foundations Associate',
                'Oracle',
                'October 2026',
              ],
              [
                '03',
                'NPTEL — The Joy of Computing Using Python',
                'NPTEL',
                'October 2026 · Elite + Gold',
              ],
            ].map((a) => (
              <article className="cert-row reveal" key={a[0]}>
                <span>{a[0]}</span>
                <div>
                  <h3>{a[1]}</h3>
                  <p>{a[2]}</p>
                </div>
                <div className="cert-date">
                  {a[3]}
                  {a[0] === '01' && <CertificateLink file="github-copilot.jpg" label="View Copilot certificate" />}
                  {a[0] === '02' && (
                    <div className="certificate-previews">
                      <CertificateLink file="oracle-certificate.png" label="View Oracle certificate" />
                      <CertificateLink file="oracle-badge.jpg" label="View Oracle badge" />
                    </div>
                  )}
                  {a[0] === '03' && <CertificateLink file="nptel-python.jpg" label="View NPTEL certificate" />}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section education" id="education">
          <div className="section-kicker reveal">
            <span>07 / EDUCATION</span>
            <i />
          </div>
          <div className="section-heading reveal">
            <h2>
              The academic
              <br />
              <em>foundation.</em>
            </h2>
            <p>Curious by nature, building a broad technical foundation.</p>
          </div>
          <div className="education-grid">
            <article className="education-card reveal">
              <span>2024 — 2028</span>
              <h3>
                B.Tech in Computer Science
                <br />
                and Business Systems
              </h3>
              <p>K.S. Rangasamy College of Technology</p>
              <div className="education-bottom">
                <span>Namakkal, Tamil Nadu</span>
                <b>
                  8.27 <small>/ 10 CGPA</small>
                </b>
              </div>
            </article>
            <article className="education-card reveal">
              <span>COMPLETED / 2024</span>
              <h3>
                Higher Secondary
                <br />
                Certificate
              </h3>
              <p>Vanmathi Matric Higher Secondary School</p>
              <div className="education-bottom">
                <span>Kallakurichi, Tamil Nadu</span>
                <b>
                  74<small>%</small>
                </b>
              </div>
            </article>
          </div>
        </section>
        <section className="section community" id="community">
          <div className="section-kicker reveal">
            <span>08 / COMMUNITY</span>
            <i />
          </div>
          <div className="community-head reveal">
            <h2>
              Beyond
              <br />
              <em>technology.</em>
            </h2>
            <p>Showing up for people, sharing what I learn and making room for others to grow.</p>
          </div>
          <div className="community-list">
            {[
              [
                '01',
                'Service Motto Volunteers',
                'Video Team Lead',
                'Led the video team and coordinated filming and documentation for events.',
              ],
              [
                '02',
                'Talent Quest for India',
                'Student Mentor',
                'Mentored school students in class and offered academic and career guidance by phone.',
              ],
              [
                '03',
                'Atchayam Trust',
                'Volunteer',
                'Supported roadside rescue, care, and rehabilitation for people experiencing homelessness.',
              ],
            ].map((x) => (
              <article className="community-item reveal" key={x[1]}>
                <span>{x[0]}</span>
                <div>
                  <h3>{x[1]}</h3>
                  <p>{x[3]}</p>
                </div>
                <b>{x[2]}</b>
                {x[0] === '03' && (
                  <div className="volunteer-gallery">
                    {[
                      ['rescue', 'Roadside rescue in Erode'],
                      ['ambulance', 'Rescue team and ambulance'],
                      ['team', 'Volunteers with supplies'],
                    ].map(([file, caption]) => {
                      const photo = `/images/volunteering/atchayam-${file}.jpg`
                      return (
                        <a key={file} className="volunteer-photo" href={photo} target="_blank" rel="noreferrer">
                          <img src={photo} alt="" loading="lazy" />
                          <span>
                            <small>Atchayam Trust</small>
                            {caption}
                          </span>
                        </a>
                      )
                    })}
                  </div>
                )}
                {x[0] === '02' && (
                  <div className="volunteer-gallery">
                    {[
                      [1, 'Classroom discussion'],
                      [2, 'Student activity'],
                      [4, 'Student presentation'],
                    ].map(([number, description]) => {
                      const photo = `/images/volunteering/tqi-${number}.jpg`
                      return (
                        <a key={photo} className="volunteer-photo" href={photo} target="_blank" rel="noreferrer">
                          <img src={photo} alt={description} loading="lazy" />
                          <span>
                            <small>Talent Quest for India</small>
                            Student Holistic Program
                          </span>
                        </a>
                      )
                    })}
                  </div>
                )}
                {x[0] === '01' && (
                  <div className="volunteer-gallery">
                    <a
                      className="volunteer-photo"
                      href="/images/volunteering/atchayam-diwali.jpg"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src="/images/volunteering/atchayam-diwali.jpg" alt="" loading="lazy" />
                      <span>
                        <small>Service Motto Volunteers</small>
                        Visiting Atchayam Trust for Diwali
                      </span>
                    </a>
                    <a
                      className="volunteer-photo"
                      href="/images/volunteering/joy-of-giving.jpg"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src="/images/volunteering/joy-of-giving.jpg" alt="" loading="lazy" />
                      <span>
                        <small>Service Motto Volunteers</small>
                        Joy of Giving
                      </span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="contact-inner container">
            <div className="section-kicker">
              <span>09 / CONTACT</span>
              <i />
            </div>
            <div className="contact-layout">
              <div>
                <h2>
                  Let’s make
                  <br />
                  something <em>matter.</em>
                </h2>
                <p>
                  I’m interested in opportunities involving artificial intelligence, software
                  development, research and immersive technologies. Reach out for collaborations,
                  internships or technical discussions.
                </p>
                <div className="contact-email">
                  <span>WRITE ME A NOTE</span>
                  <a href={'mailto:' + profile.email}>
                    {profile.email}
                    <ArrowUpRight size={17} />
                  </a>
                </div>
                <div className="contact-links">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <FaLinkedinIn size={16} /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <FaGithub size={16} /> GitHub
                  </a>
                  <a href={profile.leetcode} target="_blank" rel="noreferrer">
                    <Code2 size={16} /> LeetCode
                  </a>
                </div>
              </div>
              <ContactForm />
            </div>
            <div className="contact-bottom">
              <span>KALLAKURICHI, TAMIL NADU, INDIA</span>
              <span>
                OPEN TO MEANINGFUL WORK <i />
              </span>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer container">
        <Brand />
        <div className="footer-nav">
          {assets.resume && <Resume />}
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="motion-toggle" aria-pressed={motion} onClick={toggleMotion}>
          <span className={motion ? 'toggle-dot enabled' : 'toggle-dot'} />
          {motion ? 'Motion reduced' : 'Reduce motion'}
        </button>
        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })}
        >
          Back to top <ArrowUpRight size={14} />
        </button>
        <div className="copyright">
          © {currentYear} Balasankaran B <span>Made with intent & curiosity.</span>
        </div>
      </footer>
    </>
  )
}
function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const set = (k, v) => setValues((a) => ({ ...a, [k]: v }))
  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-title">Get in touch</div>
      <label>
        Your name
        <input
          required
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          placeholder="Name"
        />
      </label>
      <label>
        Your email
        <input
          required
          type="email"
          value={values.email}
          onChange={(e) => set('email', e.target.value)}
          placeholder="name@email.com"
        />
      </label>
      <label>
        Subject
        <input
          required
          value={values.subject}
          onChange={(e) => set('subject', e.target.value)}
          placeholder="What’s on your mind?"
        />
      </label>
      <label>
        Message
        <textarea
          required
          rows="3"
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="A little context goes a long way…"
        />
      </label>
      <button className="button primary" type="submit">
        Open Email App <ArrowUpRight size={15} />
      </button>
    </form>
  )
}

export default App
