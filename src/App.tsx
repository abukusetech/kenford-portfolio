import { useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Menu, X, MoveUpRight } from 'lucide-react'

const projects = [
  { n: '01', name: 'WEB APPLICATION', type: 'FRONTEND ENGINEERING', year: '2026', desc: 'A responsive web experience built with a focus on clear navigation, thoughtful interface design and maintainable code.', tags: ['React', 'TypeScript', 'UI Design'], tone: 'sage', mark: 'WEB' },
  { n: '02', name: 'FULL-STACK DEVELOPMENT', type: 'APPLICATION / DATABASE DESIGN', year: '2026', desc: 'Building connected application experiences, from user-facing interfaces to structured data and backend services.', tags: ['TypeScript', 'Database', 'APIs'], tone: 'silver', mark: 'DEV' },
  { n: '03', name: 'ENGINEERING LAB', type: 'EXPERIMENTS / IN PROGRESS', year: '2026', desc: 'A growing collection of technical experiments, interface studies and practical engineering explorations.', tags: ['Engineering', 'Research', 'Prototyping'], tone: 'warm', mark: 'LAB' },
]
const skills = ['Software development', 'Frontend engineering', 'Responsive interfaces', 'Database design', 'Problem solving', 'Systems thinking', 'UI implementation', 'Version control']
const reveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, 0.36, 1] } },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const closeMenu = () => setMenuOpen(false)
  const motionProps = {
    initial: reduceMotion ? false : 'hidden' as const,
    whileInView: reduceMotion ? undefined : 'visible' as const,
    viewport: { once: true, amount: .16 },
    variants: reveal,
  }

  return <main>
    <div className="grain" />
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={closeMenu}>K<span>.</span> A<span className="wordmark-small"> / ENGINEER</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {[['ABOUT', '#about'], ['SELECTED WORK', '#work'], ['CONTACT', '#contact']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-availability" href="mailto:abukusekenford@gmail.com"><span /> AVAILABLE FOR OPPORTUNITIES</a>
      </nav>
    </header>

    <section className="hero" id="home">
      <div className="hero-meta"><span>PORTFOLIO / 2026</span><span>KENYA · EAST AFRICA</span></div>
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> COMPUTER ENGINEER & SOFTWARE DEVELOPER</p>
        <h1>BUILDING<br />WITH <em>INTENT.</em></h1>
        <p className="hero-intro">I turn ideas into thoughtful digital experiences — combining engineering, design and a curiosity for how things work.</p>
        <div className="hero-actions"><a className="text-link" href="#work">EXPLORE SELECTED WORK <ArrowUpRight size={15}/></a><a className="text-link muted-link" href="#about">MORE ABOUT ME <ArrowDown size={14}/></a></div>
      </div>
      <div className="portrait-stage">
        <div className="portrait-glow" />
        <div className="portrait-frame"><img src="/portrait.jpg" alt="Portrait of Kenford Abukuse" onError={(e) => { e.currentTarget.style.opacity = '0' }} /><div className="portrait-fallback"><span>KA</span><small>PORTRAIT<br/>IMAGE</small></div></div>
        <div className="orbit orbit-one"><div className="orbit-card card-one"><small>ENGINEERING</small><b>Ideas into<br/>interfaces.</b><span>01 — BUILD</span></div><div className="orbit-card card-two"><small>SELECTED DISCIPLINES</small><b>Logic / Craft<br/>Curiosity</b><span>02 — THINK</span></div></div>
        <div className="orbit orbit-two"><div className="orbit-chip chip-one">RESEARCH ↗</div><div className="orbit-chip chip-two">DEVELOPMENT ↗</div><div className="orbit-chip chip-three">DESIGN SYSTEMS ↗</div></div>
        <div className="portrait-index"><span>FIG. 01</span><span>THE PERSON BEHIND THE WORK</span></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 / 04</span></div>
      <div className="hero-side-note">THOUGHTFUL BY DESIGN — BUILT TO BE USEFUL</div>
    </section>

    <section className="manifesto">
      <div className="section-kicker"><span>01 / PRINCIPLE</span><span>THE WAY I THINK</span></div>
      <motion.h2 {...motionProps}>GOOD WORK STARTS<br/>WITH <em>GOOD QUESTIONS.</em><br/>THEN COMES THE CRAFT.</motion.h2>
      <div className="manifesto-foot"><span>CLARITY OVER NOISE</span><span className="manifesto-rule" /><p>I believe the best digital products feel considered, work intuitively and solve real problems. Every detail should have a reason to be there.</p></div>
    </section>

    <section className="work-section" id="work">
      <div className="section-kicker"><span>02 / SELECTED WORK</span><span>A SELECTION OF BUILDS & EXPERIMENTS</span></div>
      <div className="section-heading"><h2>THE WORK<br/><em>SO FAR.</em></h2><p>A few projects from the workshop. Each one is an opportunity to learn, solve and make something useful.</p></div>
      <div className="project-list">
        {projects.map((project) => <motion.article className="project-row" key={project.n} {...motionProps}>
          <div className="project-visual"><div className={'project-screen '+project.tone}><div className="screen-top"><span>{project.mark}®</span><span>PROJECT / {project.n}</span><span>↗</span></div><div className="screen-lines"><i/><i/><i/></div><strong>{project.mark}</strong><div className="screen-bottom"><span>DESIGNED WITH INTENT</span><span>KENFORD ABUKUSE</span></div></div><span className="visual-caption">PROJECT PREVIEW / {project.n}</span></div>
          <div className="project-info"><div className="project-number">{project.n} <span>— {project.year}</span></div><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="project-desc">{project.desc}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href="mailto:abukusekenford@gmail.com?subject=Project%20enquiry">DISCUSS A SIMILAR PROJECT <MoveUpRight size={15}/></a></div>
        </motion.article>)}
      </div>
      <div className="work-note"><span>MORE PROJECTS ARE TAKING SHAPE.</span><span>CHECK BACK SOON ↗</span></div>
    </section>

    <section className="about-section" id="about">
      <div className="section-kicker"><span>03 / A LITTLE ABOUT ME</span><span>THE PERSON & THE PROCESS</span></div>
      <div className="about-grid">
        <div className="about-title"><h2>CURIOUS<br/>BY NATURE.<br/><em>ENGINEERED</em><br/>TO BUILD.</h2><div className="about-stamp">KENFORD<br/>ABUKUSE<br/><span>COMPUTER ENGINEER</span></div></div>
        <div className="about-copy"><p className="about-lead">I'm Kenford Abukuse — a computer engineering student and software developer interested in building useful, well-crafted technology.</p><p>I enjoy the space where logical thinking meets creative problem-solving: understanding a challenge, breaking it down and shaping a solution that feels clear and works reliably.</p><p>I'm currently studying at the University of the People and continuously developing my skills through hands-on projects, experimentation and learning by building.</p><div className="about-details"><div><span>BASED IN</span><b>KENYA, EAST AFRICA</b></div><div><span>EDUCATION</span><b>UNIVERSITY OF THE PEOPLE</b></div><div><span>FOCUS</span><b>COMPUTER ENGINEERING</b></div></div></div>
      </div>
      <div className="skills-block"><div className="skills-heading"><span>TOOLS & CAPABILITIES</span><span>ALWAYS LEARNING / ALWAYS BUILDING</span></div><div className="skills-grid">{skills.map((skill, i) => <div className="skill" key={skill}><span>0{i+1}</span>{skill}<ArrowUpRight size={13}/></div>)}</div></div>
    </section>

    <section className="contact-section" id="contact">
      <div className="section-kicker"><span>04 / START A CONVERSATION</span><span>HAVE SOMETHING IN MIND?</span></div>
      <div className="contact-main"><p className="eyebrow"><span className="eyebrow-line"/> OPEN TO GOOD IDEAS & COLLABORATIONS</p><h2>LET'S MAKE<br/><em>IT MATTER.</em></h2><a className="contact-cta" href="mailto:abukusekenford@gmail.com">GET IN TOUCH <ArrowUpRight size={19}/></a></div>
      <div className="contact-bottom"><div><span className="contact-label">EMAIL</span><a href="mailto:abukusekenford@gmail.com">ABUKUSEKENFORD@GMAIL.COM</a></div><div><span className="contact-label">WHATSAPP</span><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer">+254 768 860 572 ↗</a></div><div><span className="contact-label">GITHUB</span><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer">ABUKUSETECH ↗</a></div></div>
    </section>

    <footer className="footer"><a className="footer-mark" href="#home">K<span>.</span>A</a><div className="footer-center">DESIGNED WITH INTENT.<br/>BUILT WITH CURIOSITY.</div><div className="footer-right"><span>© 2026 KENFORD ABUKUSE</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </main>
}
export default App