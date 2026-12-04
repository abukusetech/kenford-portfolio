import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'

const projects = [
  { id: '01', title: 'WEB APPLICATIONS', kind: 'INTERFACE ENGINEERING', note: 'Responsive interfaces, considered interactions and practical user experiences.', stack: 'REACT / TYPESCRIPT / CSS' },
  { id: '02', title: 'SOFTWARE SYSTEMS', kind: 'APPLICATION DEVELOPMENT', note: 'Structured application logic, connected services and maintainable code.', stack: 'JAVASCRIPT / DATABASES / APIS' },
  { id: '03', title: 'ENGINEERING STUDIES', kind: 'EXPERIMENTS & RESEARCH', note: 'Technical explorations, prototypes and ideas developed through hands-on learning.', stack: 'COMPUTER ENGINEERING / RESEARCH' },
]
const faqs = [
  ['What kind of work do you do?', 'I focus on computer engineering and software development, including web interfaces, application development and technical problem solving.'],
  ['Are you available for collaborations?', 'I am open to discussing thoughtful projects, learning opportunities and suitable collaborations.'],
  ['How can I reach you?', 'Email abukusekenford@gmail.com or contact me on WhatsApp at +254 768 860 572.'],
  ['Where are you based?', 'I am based in Kenya. I have not published a street address or office location on this website.'],
]
const pageMeta: Record<string, [string, string]> = {
  '/': ['Kenford Abukuse | Computer Engineer & Developer', 'Kenford Abukuse is a computer engineering student and software developer in Kenya. Explore selected work, background and contact details.'],
  '/about': ['About | Kenford Abukuse', 'Learn about Kenford Abukuse, computer engineering studies, interests and software development focus.'],
  '/work': ['Selected Work | Kenford Abukuse', 'Selected software development and computer engineering work by Kenford Abukuse.'],
  '/faq': ['Frequently Asked Questions | Kenford Abukuse', 'Answers about work, collaborations and how to contact Kenford Abukuse.'],
  '/privacy': ['Privacy Policy | Kenford Abukuse', 'Privacy information for visitors to the Kenford Abukuse portfolio website.'],
  '/terms': ['Terms of Use | Kenford Abukuse', 'Terms governing use of the Kenford Abukuse portfolio website.'],
  '/thanks': ['Thank You | Kenford Abukuse', 'Thank you for getting in touch with Kenford Abukuse.'],
  '/404': ['Page Not Found | Kenford Abukuse', 'The page you requested could not be found. Return to the Kenford Abukuse portfolio homepage.'],
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="brand" href="/">kenford abukuse<span>®</span></a>
    <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav open' : 'nav'}>
      <a href="/about" onClick={() => setOpen(false)}>ABOUT</a><i>▪</i>
      <a href="/work" onClick={() => setOpen(false)}>PROJECTS</a><i>▪</i>
      <a href="/#contact" onClick={() => setOpen(false)}>GET IN TOUCH</a>
    </nav>
    <a className="header-contact" href="mailto:abukusekenford@gmail.com">AVAILABLE FOR WORK <span>↗</span></a>
  </header>
}

function Footer() {
  return <footer className="footer">
    <a className="footer-name" href="/">kenford abukuse<span>®</span></a>
    <div className="footer-links"><a href="/privacy">PRIVACY POLICY</a><a href="/terms">TERMS & CONDITIONS</a><a href="/faq">FAQ</a></div>
    <div className="footer-copy">© 2026 KENFORD ABUKUSE</div>
  </footer>
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const privacy = type === 'privacy'
  return <main className="inner-page">
    <div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>{privacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}</span></div>
    <p className="eyebrow">KENFORD ABUKUSE / WEBSITE INFORMATION</p>
    <h1>{privacy ? 'PRIVACY\nPOLICY.' : 'TERMS &\nCONDITIONS.'}</h1>
    <p className="legal-updated">LAST UPDATED: 4 DECEMBER 2026</p>
    {privacy ? <>
      <h2>01. INFORMATION YOU PROVIDE</h2><p>If you contact me by email or WhatsApp, I receive the information you choose to include in your message, such as your name, contact details and enquiry. Please avoid sending sensitive personal information.</p>
      <h2>02. HOW INFORMATION IS USED</h2><p>Information you send is used to read and respond to your enquiry, discuss potential work and maintain the conversation you initiated. Your details are not offered for sale.</p>
      <h2>03. COOKIES & ANALYTICS</h2><p>This portfolio does not currently declare an analytics provider or advertising tracker. If analytics or other tracking tools are added later, this policy should be updated to explain what they collect and how consent is handled where required.</p>
      <h2>04. THIRD-PARTY SERVICES</h2><p>Links to services such as GitHub, email providers and WhatsApp are governed by their own privacy practices. When you follow an external link, review the relevant provider's policy.</p>
      <h2>05. DATA RETENTION & YOUR REQUESTS</h2><p>Messages may be retained for as long as reasonably needed to respond and keep a record of the discussion. You can request access to, correction of or deletion of information you have sent by emailing abukusekenford@gmail.com.</p>
      <h2>06. CONTACT</h2><p>Questions about this policy can be sent to <a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a>.</p>
    </> : <>
      <h2>01. ABOUT THIS WEBSITE</h2><p>This website presents information about Kenford Abukuse and selected computer engineering and software development interests and work. Content is provided for general informational and portfolio purposes.</p>
      <h2>02. INTELLECTUAL PROPERTY</h2><p>Unless otherwise stated, the written content, design and original materials on this website belong to Kenford Abukuse. Project names, logos and materials belonging to other parties remain the property of their respective owners.</p>
      <h2>03. PERMITTED USE</h2><p>You may view and share links to this website for personal, educational or professional reference. You may not reproduce substantial website content or present it as your own without permission.</p>
      <h2>04. ACCURACY & AVAILABILITY</h2><p>Website content may change as projects and experience develop. No guarantee is made that the website will always be available or that every item is free from error.</p>
      <h2>05. EXTERNAL LINKS</h2><p>External websites are provided for convenience. I do not control and am not responsible for their content, availability or policies.</p>
      <h2>06. CONTACT</h2><p>Questions about these terms can be sent to <a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a>.</p>
    </>}
  </main>
}

function MainPage() {
  return <>
    <section className="hero" id="top">
      <div className="hero-topline"><span>INDEPENDENT COMPUTER ENGINEER</span><span>KENYA / EAST AFRICA</span></div>
      <div className="hero-title">
        <p className="eyebrow">DESIGN MINDED. ENGINEERING LED.</p>
        <h1>WORK THAT<br/>BEGINS <em>WITH</em><br/>CURIOSITY.</h1>
        <p className="hero-description">I build digital experiences and software with a focus on clarity, function and considered detail.</p>
        <div className="hero-actions"><a href="#work">EXPLORE PROJECTS <ArrowUpRight size={14}/></a><a href="#contact">START A PROJECT <ArrowUpRight size={14}/></a></div>
      </div>
      <div className="portrait-composition">
        <div className="portrait-halo"/>
        <img className="portrait" src="/portrait.jpg" alt="Kenford Abukuse wearing a dark hoodie and glasses, photographed against a warm orange background"/>
        <div className="orbit orbit-a"><div className="orbit-panel panel-a"><span>COMPUTER ENGINEERING</span><strong>Ideas into<br/>working systems.</strong><small>KENFORD / 001</small></div><div className="orbit-panel panel-b"><span>SOFTWARE DEVELOPMENT</span><strong>Thoughtful<br/>digital craft.</strong><small>KENFORD / 002</small></div></div>
        <div className="orbit orbit-b"><div className="orbit-label label-a">INTERFACE DESIGN / 01</div><div className="orbit-label label-b">DEVELOPMENT / 02</div><div className="orbit-label label-c">PROBLEM SOLVING / 03</div></div>
      </div>
      <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="thin-line"/><span>PORTFOLIO / 2026</span></div>
    </section>

    <section className="collaborations" id="work">
      <div className="section-intro"><span>01 / SELECTED WORK</span><p>A SELECTION OF<br/>PROJECTS & STUDIES.</p></div>
      <div className="project-index"><div className="index-head"><span>PROJECT</span><span>DISCIPLINE</span><span>YEAR</span><span>OPEN</span></div>
        {projects.map(p => <a className="index-row" href={'/case-study/'+p.id}><span>{p.id} / {p.title}</span><span>{p.kind}</span><span>2026</span><span>↗</span></a>)}
      </div>
      <div className="project-gallery">{projects.map((p,i)=><a className={'gallery-tile tile-'+(i+1)} href={'/case-study/'+p.id} key={p.id}><div className="tile-art"><span>{p.id}</span><strong>{['WEB','SYSTEMS','LAB'][i]}</strong><small>{p.stack}</small></div><div className="tile-caption"><span>{p.title}</span><span>VIEW CASE STUDY ↗</span></div></a>)}</div>
    </section>

    <section className="manifesto">
      <div className="manifesto-rule"><span>02 / APPROACH</span><span>LESS, BUT BETTER</span></div>
      <h2>GOOD WORK IS BUILT ON GOOD<br/>QUESTIONS. <em>STRATEGY PROVIDES</em><br/>THE DIRECTION. DESIGN GIVES IT<br/>FORM, AND REFINEMENT ENSURES<br/><em>EVERY DETAIL SERVES THE</em><br/>BIGGER PICTURE.</h2>
    </section>

    <section className="portrait-feature">
      <div className="feature-backdrop"/>
      <img src="/portrait.jpg" alt="Portrait of Kenford Abukuse" />
      <div className="feature-caption"><span>KENFORD ABUKUSE</span><span>COMPUTER ENGINEER / SOFTWARE DEVELOPER</span></div>
      <div className="feature-strip"><span>THOUGHTFUL BY DESIGN</span><span>BUILT WITH PURPOSE</span><span>ALWAYS LEARNING</span></div>
    </section>

    <section className="about-block" id="about">
      <div className="section-intro"><span>03 / THE PERSON</span><p>ABOUT<br/>KENFORD.</p></div>
      <div className="about-content"><h2>CURIOUS MIND.<br/><em>ENGINEERING FOCUS.</em></h2><p>I'm Kenford Abukuse, a computer engineering student at the University of the People. I enjoy understanding how technology works and building software that makes complex tasks feel clear and useful.</p><a className="underlined-link" href="/about">MORE ABOUT ME <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="contact-block" id="contact">
      <div className="section-intro"><span>04 / CONTACT</span><p>LET'S CREATE<br/>SOMETHING MEANINGFUL.</p></div>
      <div className="contact-content"><p>HAVE A PROJECT, AN IDEA OR A GOOD QUESTION?</p><h2>LET'S<br/><em>TALK.</em></h2><a className="contact-link" href="mailto:abukusekenford@gmail.com">ABUKUSEKENFORD@GMAIL.COM <ArrowUpRight size={16}/></a><div className="contact-details"><div><span>EMAIL</span><a href="mailto:abukusekenford@gmail.com">SEND AN EMAIL ↗</a></div><div><span>WHATSAPP</span><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer">+254 768 860 572 ↗</a></div><div><span>GITHUB</span><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer">ABUKUSETECH ↗</a></div></div></div>
    </section>
  </>
}

function AboutPage() {
  return <main className="inner-page"><div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>ABOUT</span></div><p className="eyebrow">THE PERSON BEHIND THE WORK</p><h1>ABOUT<br/><em>KENFORD.</em></h1><div className="inner-copy"><p>I'm Kenford Abukuse, a computer engineering student at the University of the People. I am interested in software development, digital experiences and understanding the systems behind the technology we use.</p><p>I approach projects by learning the problem, breaking it into manageable parts and building a solution with clarity and care. I am continuously developing my skills through study and practical work.</p><h2>AREAS OF INTEREST</h2><p>Computer engineering · Software development · Frontend engineering · Application design · Technical problem solving</p><a className="underlined-link" href="/work">EXPLORE SELECTED WORK ↗</a></div></main>
}
function WorkPage() {
 return <main className="inner-page"><div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>PROJECTS</span></div><p className="eyebrow">A SELECTION OF PROJECTS & STUDIES</p><h1>SELECTED<br/><em>WORK.</em></h1><div className="work-page-list">{projects.map(p=><a href={'/case-study/'+p.id} key={p.id}><span>{p.id}</span><strong>{p.title}</strong><span>{p.kind}</span><span>OPEN ↗</span></a>)}</div></main>
}
function CaseStudy({ id }: { id: string }) {
 const project=projects.find(p=>p.id===id)
 if(!project) return <NotFound/>
 return <main className="inner-page"><div className="breadcrumbs"><a href="/">HOME</a><span>/</span><a href="/work">PROJECTS</a><span>/</span><span>{project.title}</span></div><p className="eyebrow">CASE STUDY / {project.id}</p><h1>{project.title.split(' ').join('\n')}<em>.</em></h1><div className="case-meta"><div><span>DISCIPLINE</span><b>{project.kind}</b></div><div><span>YEAR</span><b>2026</b></div><div><span>TOOLS / TOPICS</span><b>{project.stack}</b></div></div><div className="case-body"><h2>OVERVIEW</h2><p>{project.note}</p><h2>PROCESS & DECISIONS</h2><p>This project entry is a portfolio placeholder. Detailed implementation notes, design decisions and supporting materials will be added when the project details and verified screenshots are ready.</p><h2>OUTCOME & LEARNINGS</h2><p>No performance figures or client outcomes are claimed here. The case study will be updated with documented results and lessons from the finished work.</p><a className="underlined-link" href="/work">BACK TO ALL PROJECTS ↗</a></div></main>
}
function FAQPage() {
 return <main className="inner-page"><div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>FAQ</span></div><p className="eyebrow">A FEW USEFUL DETAILS</p><h1>FREQUENTLY<br/><em>ASKED.</em></h1><div className="faq-list">{faqs.map(([q,a],i)=><details key={q}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div></main>
}
function ThanksPage() { return <main className="inner-page simple-page"><p className="eyebrow">MESSAGE RECEIVED</p><h1>THANK<br/><em>YOU.</em></h1><p className="inner-lead">Thanks for reaching out. If you sent an email or WhatsApp message, I'll review it and reply as soon as I can.</p><a className="underlined-link" href="/">RETURN TO HOME ↗</a></main> }
function NotFound() { return <main className="inner-page simple-page"><p className="eyebrow">ERROR / 404</p><h1>NOT HERE.<br/><em>NOT LOST.</em></h1><p className="inner-lead">The page you're looking for doesn't exist or may have moved.</p><a className="underlined-link" href="/">BACK TO HOME ↗</a></main> }

function App() {
 const [path,setPath]=useState(window.location.pathname.replace(/\/$/,'') || '/')
 useEffect(()=>{const onPop=()=>setPath(window.location.pathname.replace(/\/$/,'')||'/');window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop)},[])
 useEffect(()=>{const meta=path.startsWith('/case-study/')?['Case Study | Kenford Abukuse','A selected computer engineering and software development case study by Kenford Abukuse.']:pageMeta[path]||pageMeta['/404'];document.title=meta[0];let description=document.querySelector('meta[name="description"]');if(!description){description=document.createElement('meta');description.setAttribute('name','description');document.head.appendChild(description)}description.setAttribute('content',meta[1])},[path])
 useEffect(()=>{const dot=document.querySelector('.cursor-dot') as HTMLElement|null;if(!dot)return;const move=(event:MouseEvent)=>{dot.style.transform='translate('+event.clientX+'px,'+event.clientY+'px)'};window.addEventListener('mousemove',move);return()=>window.removeEventListener('mousemove',move)},[])\n const isCase=path.startsWith('/case-study/')
 const page=path==='/'?<MainPage/>:path==='/about'?<AboutPage/>:path==='/work'?<WorkPage/>:path==='/faq'?<FAQPage/>:path==='/privacy'?<LegalPage type="privacy"/>:path==='/terms'?<LegalPage type="terms"/>:path==='/thanks'?<ThanksPage/>:isCase?<CaseStudy id={path.split('/')[2]}/>:<NotFound/>
 return <><div className="cursor-dot"/><Header/>{page}<div className="mobile-contact"><a href="mailto:abukusekenford@gmail.com">CONTACT KENFORD ↗</a></div><Footer/></>
}
export default App
