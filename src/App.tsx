import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Github, Mail, Phone, Home, UserRound, Code2, BriefcaseBusiness, FileText, Menu, X, Palette, PenTool, Monitor, LockKeyhole, LogOut, Trash2, UploadCloud, ExternalLink } from 'lucide-react'
import { supabase, ADMIN_EMAIL, type PortfolioProject } from './lib/supabase'

const starterProjects: PortfolioProject[] = [
  { id: 'starter-1', title: 'AllTradesView', category: 'WEB APPLICATION', description: 'A web application project focused on structured workflows and clear data presentation.', thumbnail_url: '', project_url: '', alt_text: 'AllTradesView project preview', sort_order: 1 },
  { id: 'starter-2', title: 'Skiers Trading System', category: 'SOFTWARE PLATFORM', description: 'A web-based system developed around account management and application workflows.', thumbnail_url: '', project_url: '', alt_text: 'Skiers Trading System project preview', sort_order: 2 },
]
const faqs = [
  ['What do you do?', 'I work across computer engineering, software development and graphic design, creating digital products, visual identities and logos.'],
  ['What kind of design work do you take on?', 'Brand identity, logo creation, graphic design and digital design projects.'],
  ['Can I discuss a software or design project?', 'Yes. Send an email or WhatsApp message with a short description of what you have in mind.'],
  ['What is your background?', 'My technical foundation is in Computer Engineering at the University of the People, alongside hands-on work in software and visual design.'],
]
const pageMeta: Record<string,[string,string]> = {
  '/':['Kenford Abukuse | Computer Engineer & Graphic Designer','Portfolio of Kenford Abukuse, computer engineer and graphic designer working across software, digital products and visual identity.'],
  '/about':['About | Kenford Abukuse','Meet Kenford Abukuse, computer engineer and graphic designer. Explore his approach to software, digital experiences and visual identity.'],
  '/work':['Projects & Design | Kenford Abukuse','Selected software, graphic design and logo creation projects by Kenford Abukuse.'],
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
     <a className="avatar-wrap" href="/" aria-label="Kenford Abukuse home"><img src="/portrait.jpg" alt="Portrait of Kenford Abukuse"/></a>
     <span className="profile-role">Computer Engineer · Graphic Designer</span>
     <a href="/" className="profile-name">Kenford Abukuse</a>
     <div className="social-icons"><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={15}/></a><a href="mailto:abukusekenford@gmail.com" aria-label="Email"><Mail size={15}/></a><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={15}/></a></div>
     <div className="profile-actions"><a href="mailto:abukusekenford@gmail.com">Hire Me</a><a className="outline" href="https://wa.me/254768860572" target="_blank" rel="noreferrer">Contact Me</a></div>
   </div>
   <nav className={open?'side-nav is-open':'side-nav'} aria-label="Main navigation">
     {links.map(([href,label,Icon])=><a key={label} className={(path===href || (href==='/#services'&&path==='/') || (href==='/#contact'&&path==='/'))?'active':''} href={href} onClick={()=>setOpen(false)}><Icon size={16}/><span>{label}</span></a>)}
   </nav>
   <div className="sidebar-bottom"><a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a><small>© 2026 KENFORD ABUKUSE</small></div>
 </aside>
}
function Footer(){return <footer className="site-footer"><span>KENFORD ABUKUSE</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/faq">FAQ</a><a href="/admin">Admin</a></div><small>© 2026</small></footer>}
function Hero(){return <motion.section className="profile-hero" id="home" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.75}}>
 <div className="hero-photo"><img src="/portrait.jpg" alt="Kenford Abukuse, computer engineer and graphic designer"/></div>
 <div className="hero-copy"><span className="hello">HELLO THERE, I'M</span><h1>Kenford<br/><em>Abukuse</em></h1><p className="hero-specialty">COMPUTER ENGINEER <span>·</span> GRAPHIC DESIGNER</p><p className="hero-text">I turn ideas into useful technology and distinctive visual experiences. I build digital products, shape intuitive web experiences, and create graphic designs and identities that make brands memorable.</p><div className="hero-ctas"><a href="#work" className="button-primary">Explore My Work </a><a href="#contact" className="button-secondary">Contact Me</a></div></div>
 <span className="hero-index">PORTFOLIO / 2026</span>
 </motion.section>}
function ProjectMarquee({projects}:{projects:PortfolioProject[]}) {
 const items=projects.length?projects:starterProjects
 return <div className="project-marquee" aria-label="Selected projects, scroll horizontally">
  <div className="project-track">{[...items,...items].map((p,i)=><a className="project-card" href={p.project_url||('/case-study/'+encodeURIComponent(p.id))} target={p.project_url?'_blank':undefined} rel={p.project_url?'noreferrer':undefined} key={p.id+'-'+i}>
   <div className="project-thumb">{p.thumbnail_url?<img src={p.thumbnail_url} alt={p.alt_text||p.title} loading="lazy"/>:<div className="thumb-fallback"><span>{p.category||'SELECTED WORK'}</span><strong>{p.title}</strong><small>KENFORD ABUKUSE</small></div>}</div>
   <div className="project-info"><div><h3>{p.title}</h3><span>{p.category}</span></div><span className="project-visit">VIEW PROJECT</span></div>
  </a>)}</div>
 </div>
}
function HomePage({projects}:{projects:PortfolioProject[]}){return <>
 <Hero/>
 <section className="focus-strip"><span>DISCIPLINES</span><b>Computer Engineering</b><b>Software Development</b><b>Graphic Design</b><b>Logo Creation</b></section>
 <motion.section className="intro-section" id="about" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.65}}><div className="section-kicker">01 / ABOUT</div><div className="intro-content"><h2>Technology meets<br/><em>visual thinking.</em></h2><p>I'm Kenford Abukuse, a computer engineer and graphic designer. I bring technical thinking and visual creativity together to build useful software, intuitive digital experiences and distinctive brand identities.</p><a className="text-link" href="/about">More About Me </a></div></motion.section>
 <motion.section className="services-section" id="services" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65}}><div className="section-heading"><div><span className="section-kicker">02 / WHAT I DO</span><h2>Design & <em>development.</em></h2></div><p>From functional digital products to distinctive visual identities.</p></div><div className="service-grid">
  <article><Code2/><h3>Software Development</h3><p>Building application features, responsive interfaces and useful software systems.</p></article>
  <article><Palette/><h3>Graphic Design</h3><p>Creating considered visual communication for brands, campaigns and digital platforms.</p></article>
  <article><PenTool/><h3>Logo & Brand Identity</h3><p>Developing logos and visual identity systems that give brands a recognisable voice.</p></article>
  <article><Monitor/><h3>Web Design</h3><p>Designing clear, responsive digital experiences with attention to usability and detail.</p></article>
 </div></motion.section>
 <motion.section className="work-section" id="work" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65}}><div className="section-heading"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Projects & <em>creative work.</em></h2></div><a className="text-link" href="/work">All Projects </a></div><ProjectMarquee projects={projects}/><p className="marquee-hint">SCROLL SIDEWAYS TO EXPLORE</p></motion.section>
 <section className="contact-section" id="contact"><div><span className="section-kicker">04 / GET IN TOUCH</span><h2>Let's make<br/><em>something good.</em></h2><p>Have a software project, design brief or collaboration in mind? Send me the details.</p></div><div className="contact-options"><a href="mailto:abukusekenford@gmail.com"><Mail/><span><small>EMAIL</small>abukusekenford@gmail.com</span></a><a href="https://wa.me/254768860572" target="_blank" rel="noreferrer"><Phone/><span><small>WHATSAPP</small>+254 768 860 572</span></a><a href="https://github.com/abukusetech" target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small>github.com/abukusetech</span></a></div></section>
 </>}
function AboutPage(){return <main className="content-page"><Crumb current="About"/><span className="section-kicker">THE PERSON BEHIND THE WORK</span><h1>About <em>Kenford.</em></h1><div className="prose"><p>I'm Kenford Abukuse, a computer engineer and graphic designer working across software development, digital experiences and visual communication. My technical foundation comes from Computer Engineering at the University of the People, while my design practice focuses on clear ideas and strong visual identities.</p><p>I enjoy solving practical problems through technology and design. I move from understanding the goal to shaping a clear direction, building with care and refining the details until the result feels purposeful, polished and easy to use.</p><h2>Areas of practice</h2><p>Computer engineering, software development, web design, graphic design, logo creation and brand identity.</p><a className="button-primary" href="/work">Explore My Work </a></div></main>}
function WorkPage({projects}:{projects:PortfolioProject[]}){const items=projects.length?projects:starterProjects;return <main className="content-page"><Crumb current="Works"/><span className="section-kicker">SOFTWARE / DESIGN / BRAND IDENTITY</span><h1>Selected <em>work.</em></h1><ProjectMarquee projects={items}/></main>}
function Crumb({current}:{current:string}){return <div className="breadcrumbs"><a href="/">HOME</a><span>/</span><span>{current.toUpperCase()}</span></div>}
function CaseStudy({id,projects}:{id:string;projects:PortfolioProject[]}){const p=(projects.length?projects:starterProjects).find(x=>x.id===id);if(!p)return <NotFound/>;return <main className="content-page"><Crumb current={p.title}/><span className="section-kicker">PROJECT DETAIL</span><h1>{p.title}</h1>{p.thumbnail_url&&<img className="case-image" src={p.thumbnail_url} alt={p.alt_text||p.title}/>}<div className="case-facts"><span>{p.category}</span><span>KENFORD ABUKUSE</span></div><div className="prose"><h2>Overview</h2><p>{p.description||'Project details will be added here.'}</p>{p.project_url&&<a className="button-primary" href={p.project_url} target="_blank" rel="noreferrer">Open Project <ExternalLink size={14}/></a>}<p><a href="/work">Back to selected work</a></p></div></main>}
function FAQPage(){return <main className="content-page"><Crumb current="FAQ"/><span className="section-kicker">A FEW USEFUL DETAILS</span><h1>Frequently <em>asked.</em></h1><div className="faq-list">{faqs.map(([q,a],i)=><details key={q}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div></main>}
function LegalPage({type}:{type:'privacy'|'terms'}){const privacy=type==='privacy';const sections=privacy?[
 ['Information you provide','If you contact me by email or WhatsApp, I receive the information you choose to include in your message. Please avoid sending sensitive personal information.'],
 ['How information is used','Information is used to respond to your enquiry and maintain the conversation you initiated. Your details are not offered for sale.'],
 ['Project administration','The private project administration area uses Supabase authentication, database and file storage when configured. Project thumbnails and project details are stored to display on this portfolio.'],
 ['Third-party services','External services such as Supabase, GitHub, email providers and WhatsApp have their own privacy practices.'],
 ['Your requests','You can request access to, correction of or deletion of information you have sent by emailing abukusekenford@gmail.com.']
 ]:[
 ['About this website','This website presents information about Kenford Abukuse and selected computer engineering, software development and design work.'],
 ['Intellectual property','Unless otherwise stated, original written content, design and materials belong to Kenford Abukuse. Third-party materials remain the property of their owners.'],
 ['Permitted use','You may view and share links to this website. Do not reproduce substantial website content or present it as your own without permission.'],
 ['Accuracy and availability','Website content may change as projects and experience develop. No guarantee is made that the website will always be available or error-free.'],
 ['External links','External websites are provided for convenience. I do not control their content, availability or policies.']
 ];return <main className="content-page"><Crumb current={privacy?'Privacy Policy':'Terms & Conditions'}/><span className="section-kicker">WEBSITE INFORMATION</span><h1>{privacy?'Privacy':'Terms &'} <em>{privacy?'policy.':'conditions.'}</em></h1><p className="last-updated">LAST UPDATED: 4 DECEMBER 2026</p><div className="prose">{sections.map(([h,p],i)=><section key={h}><h2>0{i+1}. {h}</h2><p>{p}</p></section>)}<p>Questions? <a href="mailto:abukusekenford@gmail.com">abukusekenford@gmail.com</a></p></div></main>}
function ThanksPage(){return <main className="content-page"><span className="section-kicker">MESSAGE RECEIVED</span><h1>Thank <em>you.</em></h1><p className="page-lead">Thanks for reaching out. I'll review your message and reply as soon as I can.</p><a className="button-primary" href="/">Return Home </a></main>}
function NotFound(){return <main className="content-page"><span className="section-kicker">ERROR / 404</span><h1>Page not <em>found.</em></h1><p className="page-lead">The page you're looking for doesn't exist or may have moved.</p><a className="button-primary" href="/">Back to Home </a></main>}
function AdminPage(){
 const [session,setSession]=useState<import('@supabase/supabase-js').Session|null>(null),[email,setEmail]=useState(ADMIN_EMAIL),[password,setPassword]=useState(''),[projects,setProjects]=useState<PortfolioProject[]>([]),[title,setTitle]=useState(''),[category,setCategory]=useState('WEB / SOFTWARE'),[description,setDescription]=useState(''),[projectUrl,setProjectUrl]=useState(''),[altText,setAltText]=useState(''),[file,setFile]=useState<File|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('')
 useEffect(()=>{
  if(!supabase)return
  let active=true
  let authEventReceived=false
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,next)=>{
   authEventReceived=true
   if(!active)return
   if(event==='SIGNED_OUT'){setSession(null);return}
   if(next?.user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase())setSession(next)
   else if(event==='INITIAL_SESSION'||event==='SIGNED_IN')setSession(null)
  })
  void supabase.auth.getSession().then(({data,error})=>{
   if(active&&!authEventReceived){
    const current=data.session
    setSession(current?.user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase()?current:null)
    if(error)setMessage(error.message)
   }
  })
  return()=>{active=false;subscription.unsubscribe()}
 },[])
 const load=async()=>{if(!supabase)return;const {data,error}=await supabase.from('portfolio_projects').select('*').order('sort_order',{ascending:true}).order('created_at',{ascending:false});if(error)setMessage(error.message);else setProjects((data||[]) as PortfolioProject[])}
 useEffect(()=>{if(session?.user?.email===ADMIN_EMAIL)void load()},[session])
 const signIn=async(e:FormEvent)=>{e.preventDefault();if(!supabase){setMessage('Supabase is not configured. Add the environment variables described in .env.example.');return}setBusy(true);setMessage('');const {data,error}=await supabase.auth.signInWithPassword({email:email.trim(),password});setBusy(false);if(error){setMessage(error.message);return}if(data.session?.user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase()){setSession(data.session);setMessage('Signed in successfully.')}else{await supabase.auth.signOut();setSession(null);setMessage('This account is not authorised as the portfolio administrator.')}}
 const addProject=async(e:FormEvent)=>{e.preventDefault();if(!supabase)return;if(!title.trim()){setMessage('Enter a project title.');return}setBusy(true);setMessage('Uploading project...');let thumbnailUrl='';if(file){const safeName=file.name.toLowerCase().replace(/[^a-z0-9.-]/g,'-');const path=Date.now()+'-'+safeName;const {error:uploadError}=await supabase.storage.from('project-thumbnails').upload(path,file,{upsert:false});if(uploadError){setBusy(false);setMessage(uploadError.message);return}thumbnailUrl=supabase.storage.from('project-thumbnails').getPublicUrl(path).data.publicUrl}
 const {error}=await supabase.from('portfolio_projects').insert({title:title.trim(),category,description,thumbnail_url:thumbnailUrl,project_url:projectUrl.trim(),alt_text:altText.trim()||title.trim(),sort_order:projects.length+1});setBusy(false);if(error){setMessage(error.message);return}setTitle('');setDescription('');setProjectUrl('');setAltText('');setFile(null);setMessage('Project published.');await load()}
 const removeProject=async(id:string)=>{if(!supabase||!window.confirm('Delete this project from the portfolio?'))return;const {error}=await supabase.from('portfolio_projects').delete().eq('id',id);if(error)setMessage(error.message);else{setMessage('Project deleted.');await load()}}
 const signOut=async()=>{if(supabase)await supabase.auth.signOut()}
 if(!supabase)return <main className="content-page admin-page"><Crumb current="Admin"/><span className="section-kicker">PORTFOLIO MANAGEMENT</span><h1>Admin <em>setup.</em></h1><div className="admin-message">Connect Supabase to enable the secure project manager. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your local environment, then run the SQL setup file in your Supabase project.</div><a className="text-link" href="/">Back to portfolio </a></main>
 if(session?.user?.email!==ADMIN_EMAIL)return <main className="content-page admin-page"><Crumb current="Admin"/><span className="section-kicker">PRIVATE AREA</span><h1>Project <em>manager.</em></h1><form className="admin-form login-form" onSubmit={signIn}><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="button-primary" disabled={busy}><LockKeyhole size={15}/>{busy?'Signing in...':'Sign in'}</button>{message&&<p className="form-message">{message}</p>}</form><p className="admin-note">Sign in with the admin account created in your Supabase project.</p></main>
 return <main className="content-page admin-page"><div className="admin-top"><div><span className="section-kicker">PRIVATE AREA</span><h1>Manage <em>projects.</em></h1></div><button className="button-secondary" onClick={signOut}><LogOut size={14}/> Sign out</button></div><p className="admin-note">Signed in as {session.user.email}. Add a thumbnail, project details and destination link. Published projects appear in the horizontal showcase.</p><form className="admin-form" onSubmit={addProject}><h2>Add a project</h2><label>Project title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Brand identity for..." required/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option>WEB / SOFTWARE</option><option>GRAPHIC DESIGN</option><option>LOGO & BRAND IDENTITY</option><option>WEB DESIGN</option><option>COMPUTER ENGINEERING</option></select></label><label>Short description<textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3} placeholder="What was the project about?"/></label><label>Project or case-study link<input type="url" value={projectUrl} onChange={e=>setProjectUrl(e.target.value)} placeholder="https://..."/></label><label>Thumbnail image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files?.[0]||null)}/><small>Use JPG, PNG or WebP. Recommended landscape image, at least 1200 × 800 px.</small></label><label>Image description (alt text)<input value={altText} onChange={e=>setAltText(e.target.value)} placeholder="Describe what the thumbnail shows"/></label><button className="button-primary" disabled={busy}><UploadCloud size={15}/>{busy?'Publishing...':'Publish project'}</button>{message&&<p className="form-message">{message}</p>}</form><section className="admin-projects"><h2>Published projects <span>{projects.length}</span></h2>{projects.length===0?<p className="admin-note">No projects have been published yet.</p>:projects.map(p=><article key={p.id}>{p.thumbnail_url?<img src={p.thumbnail_url} alt={p.alt_text||p.title}/>:<div className="admin-no-image">NO THUMBNAIL</div>}<div><strong>{p.title}</strong><small>{p.category}</small>{p.project_url&&<a href={p.project_url} target="_blank" rel="noreferrer">Open link <ExternalLink size={12}/></a>}</div><button aria-label={'Delete '+p.title} onClick={()=>void removeProject(p.id)}><Trash2 size={16}/></button></article>)}</section></main>
}
export default function App(){
 const [path,setPath]=useState(window.location.pathname.replace(/\/$/,'')||'/')
 const [projects,setProjects]=useState<PortfolioProject[]>([])
 useEffect(()=>{const pop=()=>setPath(window.location.pathname.replace(/\/$/,'')||'/');window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[])
 useEffect(()=>{const meta=path.startsWith('/case-study/')?['Project | Kenford Abukuse','A software, graphic design or brand identity project by Kenford Abukuse.']:pageMeta[path]||pageMeta['/404'];document.title=meta[0];let d=document.querySelector('meta[name="description"]');if(!d){d=document.createElement('meta');d.setAttribute('name','description');document.head.appendChild(d)}d.setAttribute('content',meta[1])},[path])
 useEffect(()=>{if(!supabase)return;supabase.from('portfolio_projects').select('*').order('sort_order',{ascending:true}).order('created_at',{ascending:false}).then(({data})=>{if(data)setProjects(data as PortfolioProject[])})},[])
 const page=path==='/'?<HomePage projects={projects}/>:path==='/about'?<AboutPage/>:path==='/work'?<WorkPage projects={projects}/>:path==='/faq'?<FAQPage/>:path==='/privacy'?<LegalPage type="privacy"/>:path==='/terms'?<LegalPage type="terms"/>:path==='/thanks'?<ThanksPage/>:path==='/admin'?<AdminPage/>:path.startsWith('/case-study/')?<CaseStudy id={decodeURIComponent(path.split('/')[2])} projects={projects}/>:<NotFound/>
 return <div className="portfolio-shell"><Sidebar path={path}/><div className="main-column">{page}<Footer/></div></div>
}
