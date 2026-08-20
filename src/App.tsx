import { useEffect, useRef, useState } from 'react'
import {
  education,
  experience,
  profile,
  projects,
  skills,
} from './data'
import './App.css'

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    el.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return ref
}

export default function App() {
  const [navSolid, setNavSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pageRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page" ref={pageRef}>
      <div className="atmosphere" aria-hidden="true">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="grid-fade" />
      </div>

      <header className={`nav ${navSolid ? 'nav-solid' : ''}`}>
        <a className="nav-brand" href="#top" onClick={closeMenu}>
          Numair Majid
        </a>
        <button
          className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <a className="nav-cta" href={profile.resume} download onClick={closeMenu}>
            Resume
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="hero-kicker animate-in">Senior Full Stack Engineer</p>
            <h1 className="hero-name animate-in delay-1">{profile.name}</h1>
            <p className="hero-tagline animate-in delay-2">{profile.tagline}</p>
            <div className="hero-actions animate-in delay-3">
              <a className="btn btn-primary" href="#projects">
                View work
              </a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                Get in touch
              </a>
            </div>
          </div>
          <div className="hero-visual animate-in delay-2" aria-hidden="true">
            <div className="hero-panel">
              <div className="hero-panel-glow" />
              <ul className="hero-stack">
                <li>Ruby on Rails</li>
                <li>Python · FastAPI</li>
                <li>React · Next.js</li>
                <li>AWS CDK · Azure</li>
                <li>NLP · RAG · CV</li>
              </ul>
              <p className="hero-location">{profile.location}</p>
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-head reveal">
            <p className="eyebrow">About</p>
            <h2>Engineering that connects models, APIs, and interfaces.</h2>
          </div>
          <div className="about-grid">
            <p className="about-lead reveal">{profile.summary}</p>
            <div className="about-meta reveal">
              <div>
                <span className="meta-label">Education</span>
                <strong>{education.school}</strong>
                <p>
                  {education.degree}
                  <br />
                  {education.period}
                </p>
              </div>
              <div>
                <span className="meta-label">Focus</span>
                <strong>AI-enabled full stack</strong>
                <p>
                  Production systems spanning backend services, frontend UX, and
                  cloud infrastructure.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-head reveal">
            <p className="eyebrow">Experience</p>
            <h2>Where I’ve built and led delivery.</h2>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li className="timeline-item reveal" key={`${job.company}-${job.role}`}>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-body">
                  <div className="timeline-top">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="company">{job.company}</p>
                    </div>
                    <div className="timeline-meta">
                      <span>{job.period}</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="section projects">
          <div className="section-head reveal">
            <p className="eyebrow">Selected work</p>
            <h2>Projects that show the range.</h2>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <a
                className="project reveal"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                key={project.name}
                style={{ ['--i' as string]: index }}
              >
                <div className="project-index">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="tags">
                    {project.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="section skills">
          <div className="section-head reveal">
            <p className="eyebrow">Skills</p>
            <h2>Tools I use to ship.</h2>
          </div>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group reveal" key={group}>
                <h3>{group}</h3>
                <ul>
                  {items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-panel reveal">
            <p className="eyebrow">Contact</p>
            <h2>Let’s build something durable.</h2>
            <p>
              Open to collaborations, consulting, and full-time roles where
              systems thinking and shipping quality matter.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a
                className="btn btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a className="btn btn-ghost" href={profile.resume} download>
                Download resume
              </a>
            </div>
            <p className="contact-phone">{profile.phone}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with React · Hosted on GitHub Pages</p>
      </footer>
    </div>
  )
}
