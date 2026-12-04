import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Mail, Phone, Home, UserRound, Code2, BriefcaseBusiness, FileText, Menu, X, ExternalLink } from 'lucide-react'

const projects = [
  { id: '01', title: 'AllTradesView', kind: 'WEB APPLICATION', note: 'A trading journal and performance management platform focused on structured workflows and clear data presentation.', stack: 'REACT / TYPESCRIPT / SUPABASE' },
  { id: '02', title: 'Skiers Trading System', kind: 'SOFTWARE PLATFORM', note: 'A web-based system developed around account management, trading workflows and application logic.', stack: 'REACT / TYPESCRIPT / DATABASES' },
  { id: '03', title: 'Engineering Projects', kind: 'LEARNING & EXPERIMENTS', note: 'A growing collection of practical software experiments, prototypes and computer engineering studies.', stack: 'PROGRAMMING / SYSTEMS / RESEARCH' },
]
const faqs = [
  ['What do you focus on?', 'I study computer engineering and build software projects, with interests in web applications, frontend engineering and practical problem solving.'],
  ['Are you open to collaborations?', 'Yes. I am open to discussing suitable software projects, technical collaborations and learning opportunities.'],
  ['How can I contact you?', 'Email abukusekenford@gmail.com or reach me on WhatsApp at +254 768 860 572.'],
  ['Where are you based?', 'I am based in Kenya. I do not publish a street address on this portfolio.'],
]
const pageMeta: Record<string,[string,string]> = {
  '/':['Kenford Abukuse | Computer Engineer','Portfolio of Kenford Abukuse, computer engineering student and software developer.'],
  '/about':['About | Kenford Abukuse','About Kenford Abukuse, computer engineering studies and software development interests.'],
  '/work':['Projects | Kenford Abukuse','Selected software projects and computer engineering work by Kenford Abukuse.'],
  '/faq':['FAQ | Kenford Abukuse','Frequently asked questions about Kenford Abukuse and his work.'],
  '/privacy':['Privacy Policy | Kenford Abukuse','Privacy policy for the Kenford Abukuse portfolio website.'],
  '/terms':['Terms & Conditions | Kenford Abukuse','Terms and conditions for the Kenford Abukuse portfolio website.'],
  '/thanks':['Thank You | Kenford Abukuse','Thank you for contacting Kenford Abukuse.'],
  '/404':['Page Not Found | Kenford Abukuse','The requested page could not be found.'],
}
function Sidebar({path}:{path:string}) {
 const [open,setOpen]=useState(false)
 const links=[['/','Home',Home],['/about','About',UserRound],['/#services','Services',Code2],['/work','Works',BriefcaseBusiness],['/faq','FAQ',FileText],['/#contact','Contact',Mail]] as const
 return <aside className="sidebar">
   <div className="sidebar-mobile-top"><a className="sidebar-brand" href="/">KENFORD<span>ABUKUSE</span></a><button className="sidebar-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>
   <div className="profile-card">
     <div className="avatar-wrap"><img src="/portrait.jpg" alt="Portrait of Kenford Abukuse"/></div>
     <span className="profile-role">Computer Engineer</span>
     <a href="/" className="profile-name">Kenford Abukuse</a>
     <div className="social-icons"><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={14}/></a><a href="mailto:abukusekenford@gmail.com" aria-label="Email"><Mail size={14}/></a><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={14}/></a></div>
     <div className="profile-actions"><a href="mailto:abukusekenford@gmail.com">Hire Me <ArrowUpRight size={12}/></a><a className="outline" href="https://wa.me/254768860572" target="_blank" rel="noreferrer">Contact Me</a></div>
   </div>
   <nav className={open?'side-nav is-open':'side-nav'} aria-label="Main navigation">
     {links.map(([href,label,Icon])=><a key={label} className={(path===href || (href==='/#services'&&path==='/') || (href==='/#contact'&&path==='/'))?'active':''} href={href} onClick={()=>setOpen(false)}><Icon size={15}/><span>{label}</span><ArrowUpRight className="nav-arrow" size={12}/></a>)}
   </nav>
   <div className="sidebar-bottom"><span className="availability"><i/> OPEN TO OPPORTUNITIES</span><a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a><small>© 2026 KENFORD ABUKUSE</small></div>
 </aside>
}
function Footer(){return <footer className="site-footer"><span>KENFORD ABUKUSE</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/faq">FAQ</a></div><small>© 2026</small></footer>}
function Hero(){return <section className="profile-hero" id="home">
 <div className="hero-photo"><img src="/portrait.jpg" alt="Kenford Abukuse portrait"/></div>
 <div className="hero-copy"><span className="hello">HELLO THERE, I'M</span><h1>Kenford<br/><em>Abukuse</em></h1><p className="hero-specialty"><i/> Computer Engineering Student <b/> <i/> Software Developer</p><p className="hero-text">I build useful digital experiences and software systems with curiosity, clear thinking and attention to detail.</p><div className="hero-ctas"><a href="#work" className="button-primary">Explore My Work <ArrowUpRight size={15}/></a><a href="#contact" className="button-secondary">Contact Me</a></div></div>
 <span className="hero-index">PORTFOLIO / 2026</span>
 </section>}
function HomePage(){return <>
 <Hero/>
 <section className="trusted-row"><span>FOCUS AREAS</span><b>Computer Engineering</b><b>Software Development</b><b>Web Applications</b><b>Problem Solving</b></section>
 <section className="intro-section" id="about"><div className="section-kicker">01 / BIOGRAPHY</div><div className="intro-content"><h2>Building with<br/><em>purpose and curiosity.</em></h2><p>I'm Kenford Abukuse, a computer engineering student at the University of the People. I enjoy exploring how technology works and turning ideas into useful, well-structured digital products.</p><a className="text-link" href="/about">More About Me <ArrowUpRight size={15}/></a></div></section>
 <section className="services-section" id="services"><div className="section-heading"><div><span className="section-kicker">02 / WHAT I DO</span><h2>Areas of <em>focus.</em></h2></div><p>Practical engineering, thoughtful interfaces and a steady commitment to learning.</p></div><div className="service-grid">
  <article><span>01</span><Code2/><h3>Software Development</h3><p>Building application features, interfaces and reliable software workflows.</p></article>
  <article><span>02</span><BriefcaseBusiness/><h3>Web Applications</h3><p>Creating responsive web experiences with attention to usability and structure.</p></article>
  <article><span>03</span><FileText/><h3>Technical Learning</h3><p>Exploring computer engineering concepts through study, experiments and practical projects.</p></article>
 </div></section>
 <section className="work-section" id="work"><div className="section-heading"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Projects & <em>practice.</em></h2></div><a className="text-link" href="/work">View All Projects <ArrowUpRight size={15}/></a></div><div className="work-grid">{projects.map((p,i)=><a className={'work-card work-card-'+(i+1)} href={'/case-study/'+p.id} key={p.id}><div className="work-visual"><span>{p.id} / 03</span><strong>{['ALL<br/>TRADES','SKIERS<br/>SYSTEM','ENGINEERING<br/>LAB'][i].split('<br/>').map((x,j)=><span key={j}>{x}</span>)}</strong><small>{p.stack}</small><ArrowUpRight className="work-arrow"/></div><div className="work-info"><div><h3>{p.title}</h3><span>{p.kind}</span></div><ArrowUpRight size={18}/></div></a>)}</div></section>
 <section className="contact-section" id="contact"><div><span className="section-kicker">04 / GET IN TOUCH</span><h2>Have an idea?<br/><em>Let's talk.</em></h2><p>For project enquiries, collaborations or a good conversation about technology, reach out.</p></div><div className="contact-options"><a href="mailto:abukusekenford@gmail.com"><Mail/><span><small>EMAIL ME</small>abukusekenford@gmail.com</span><ArrowUpRight/></a><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer"><Phone/><span><small>WHATSAPP</small>+254 768 860 572</span><ArrowUpRight/></a><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>github.com/abukusetech</span><ArrowUpRight/></a></div></section>
 </>}
function AboutPage(){return <main className="content-page"><Crumb current="About"/><span className="section-kicker">THE PERSON BEHIND THE WORK</span><h1>About <em>Kenford.</em></h1><div className="prose"><p>I'm Kenford Abukuse, a computer engineering student at the University of the People. I am interested in software development, digital experiences and understanding the systems behind the technology we use.</p><p>I approach projects by understanding the problem, breaking it into manageable parts and building a solution with clarity and care. I continue to develop my skills through study and practical work.</p><h2>Areas of interest</h2><p>Computer engineering, software development, frontend engineering, application design and technical problem solving.</p><a className="button-primary" href="/work">Explore My Work <ArrowUpRight size={15}/></a></div></main>}
function WorkPage(){return <main className="content-page"><Crumb current="Works"/><span className="section-kicker">A SELECTION OF PROJECTS & STUDIES</span><h1>Selected <em>work.</em></h1><div className="listing">{projects.map(p=><a href={'/case-study/'+p.id} key={p.id}><span>{p.id}</span><strong>{p.title}</strong><small>{p.kind}</small><ArrowUpRight/></a>)}</div></main>}
function Crumb({current}:{current:string}){return <div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>{current.toUpperCase()}</span></div>}
function CaseStudy({id}:{id:string}){const p=projects.find(x=>x.id===id);if(!p)return <NotFound/>;return <main className="content-page"><Crumb current={p.title}/><span className="section-kicker">PROJECT / {p.id}</span><h1>{p.title}</h1><div className="case-facts"><span>{p.kind}</span><span>2026</span><span>{p.stack}</span></div><div className="prose"><h2>Overview</h2><p>{p.note}</p><h2>Process & decisions</h2><p>This portfolio entry will be expanded with verified project details, implementation notes and supporting visuals as the work is documented.</p><h2>Outcome & learnings</h2><p>No unverified performance figures or client outcomes are claimed. This case study will be updated with documented results.</p><a className="text-link" href="/work">Back to all projects <ArrowUpRight size={15}/></a></div></main>}
function FAQPage(){return <main className="content-page"><Crumb current="FAQ"/><span className="section-kicker">A FEW USEFUL DETAILS</span><h1>Frequently <em>asked.</em></h1><div className="faq-list">{faqs.map(([q,a],i)=><details key={q}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div></main>}
function LegalPage({type}:{type:'privacy'|'terms'}){const privacy=type==='privacy';return <main className="content-page"><Crumb current={privacy?'Privacy Policy':'Terms & Conditions'}/><span className="section-kicker">WEBSITE INFORMATION</span><h1>{privacy?'Privacy':'Terms &'} <em>{privacy?'policy.':'conditions.'}</em></h1><p className="last-updated">LAST UPDATED: 4 DECEMBER 2026</p><div className="prose">{(privacy?[
 ['Information you provide','If you contact me by email or WhatsApp, I receive the information you choose to include in your message. Please avoid sending sensitive personal information.'],
 ['How information is used','Information is used to respond to your enquiry and maintain the conversation you initiated. Your details are not offered for sale.'],
 ['Cookies and analytics','This portfolio does not currently declare an analytics provider or advertising tracker. This policy will be updated if tracking tools are introduced.'],
 ['Third-party services','External services such as GitHub, email providers and WhatsApp have their own privacy practices.'],
 ['Your requests','You can request access to, correction of or deletion of information you have sent by emailing abukusekenford@gmail.com.']
 ]:[
 ['About this website','This website presents information about Kenford Abukuse and selected computer engineering and software development interests and work.'],
 ['Intellectual property','Unless otherwise stated, original written content, design and materials belong to Kenford Abukuse. Third-party materials remain the property of their owners.'],
 ['Permitted use','You may view and share links to this website. Do not reproduce substantial website content or present it as your own without permission.'],
 ['Accuracy and availability','Website content may change as projects and experience develop. No guarantee is made that the website will always be available or error-free.'],
 ['External links','External websites are provided for convenience. I do not control their content, availability or policies.']
 ]).map(([h,p],i)=><section key={h}><h2>0{i+1}. {h}</h2><p>{p}</p></section>)}<p>Questions? <a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a></p></div></main>}
function ThanksPage(){return <main className="content-page"><span className="section-kicker">MESSAGE RECEIVED</span><h1>Thank <em>you.</em></h1><p className="page-lead">Thanks for reaching out. I'll review your message and reply as soon as I can.</p><a className="button-primary" href="/">Return Home <ArrowUpRight size={15}/></a></main>}
function NotFound(){return <main className="content-page"><span className="section-kicker">ERROR / 404</span><h1>Page not <em>found.</em></h1><p className="page-lead">The page you're looking for doesn't exist or may have moved.</p><a className="button-primary" href="/">Back to Home <ArrowUpRight size={15}/></a></main>}
export default function App(){
 const [path,setPath]=useState(window.location.pathname.replace(/\/$/,'')||'/')
 useEffect(()=>{const pop=()=>setPath(window.location.pathname.replace(/\/$/,'')||'/');window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[])
 useEffect(()=>{const meta=path.startsWith('/case-study/')?['Project | Kenford Abukuse','A software and computer engineering project by Kenford Abukuse.']:pageMeta[path]||pageMeta['/404'];document.title=meta[0];let d=document.querySelector('meta[name="description"]');if(!d){d=document.createElement('meta');d.setAttribute('name','description');document.head.appendChild(d)}d.setAttribute('content',meta[1])},[path])
 const page=path==='/'?<HomePage/>:path==='/about'?<AboutPage/>:path==='/work'?<WorkPage/>:path==='/faq'?<FAQPage/>:path==='/privacy'?<LegalPage type="privacy"/>:path==='/terms'?<LegalPage type="terms"/>:path==='/thanks'?<ThanksPage/>:path.startsWith('/case-study/')?<CaseStudy id={path.split('/')[2]}/>:<NotFound/>
 return <div className="portfolio-shell"><Sidebar path={path}/><div className="main-column">{page}<Footer/></div></div>
}
