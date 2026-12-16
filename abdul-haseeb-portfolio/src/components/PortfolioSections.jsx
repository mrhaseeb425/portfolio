import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  BriefcaseBusiness,
  Database,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquareCode,
  Phone,
  Radio,
  Send,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { additionalInfo, education, experience, projects, services, skillGroups } from '../data/portfolio'
import CvAction from './CvAction'

const serviceIcons = {
  server: Server,
  api: Braces,
  database: Database,
  integrations: Workflow,
  ai: Sparkles,
  realtime: Radio,
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="section-heading-side">
        {number && <span className="section-number">{number}</span>}
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy reveal">
          <div className="availability"><span className="availability-dot" />Backend Developer <span className="availability-divider">/</span> Karachi, Pakistan</div>
          <h1>Building Powerful Backend Systems <span>&amp; Scalable APIs.</span></h1>
          <p className="hero-intro">
            Hi, I&apos;m Abdul Haseeb, a Backend Developer passionate about building reliable,
            scalable, and efficient server-side applications.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View my projects <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-text" href="#contact">
              Contact me <ArrowRight size={16} aria-hidden="true" />
            </a>
            <CvAction />
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            <a className="hero-social-link" href="https://github.com/mrhaseeb425" target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a className="hero-social-link" href="https://www.linkedin.com/in/abdul-haseeb-060416398/" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual reveal" aria-label="Illustration of a backend API request flow">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="architecture-card">
            <div className="terminal-top">
              <span className="terminal-dots"><i /><i /><i /></span>
              <span>request-flow.js</span>
              <span className="terminal-status">● API flow map</span>
            </div>
            <div className="terminal-code">
              <div><span className="line-no">01</span><span className="code-muted">// a thoughtful request lifecycle</span></div>
              <div><span className="line-no">02</span><span><b>const</b> request = <em>validate</em>(input)</span></div>
              <div><span className="line-no">03</span><span><b>const</b> result = <em>await</em> service.run(request)</span></div>
              <div><span className="line-no">04</span><span><b>return</b> response.<strong>json</strong>(result)</span></div>
            </div>
            <div className="flow-map">
              <div className="flow-node"><MessageSquareCode size={18} /><span>Request</span></div>
              <span className="flow-connector"><i /></span>
              <div className="flow-node flow-node-active"><Server size={18} /><span>API</span></div>
              <span className="flow-connector"><i /></span>
              <div className="flow-node"><Database size={18} /><span>Data</span></div>
            </div>
            <div className="architecture-footer"><span><span className="tiny-dot" /> Designed for reliability</span><span>01 — 03</span></div>
          </div>
          <div className="visual-caption"><span className="caption-line" />Thoughtful systems. Practical solutions.</div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-rule" /> INTRODUCTION</div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDownRight size={15} /></a>
    </section>
  )
}

export function About() {
  const highlights = [
    { title: 'Production backend development', icon: Server },
    { title: 'API architecture', icon: Braces },
    { title: 'Database optimization', icon: Database },
    { title: 'AI integrations', icon: Sparkles },
    { title: 'Real-time applications', icon: Radio },
    { title: 'Clean, maintainable code', icon: GitBranch },
  ]

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading eyebrow="A little about me" title="About Me" number="01" />
        <div className="about-layout">
          <div className="about-intro reveal">
            <span className="big-quote">“</span>
            <h3>I build the dependable systems that make digital products work.</h3>
          </div>
          <div className="about-copy reveal">
            <p>
              I&apos;m a Backend Developer with hands-on experience designing and shipping
              production systems using Node.js (Express) and PHP (Laravel). I&apos;ve delivered
              live applications including an HRM &amp; Attendance Management System,
              Whats-For-Dinner, A.I.P.A., and ClearShine Cleaning.
            </p>
            <p>
              My work spans MySQL database design, Prisma and Eloquent ORM management,
              RESTful APIs, real-time systems, conversational AI, webhooks, and cloud storage.
              I value clean, scalable server-side code and practical solutions that remain
              maintainable as products grow.
            </p>
            <a className="inline-link" href="#experience">Explore my experience <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="highlight-grid">
          {highlights.map(({ title, icon: Icon }, index) => (
            <div className="highlight-item reveal" key={title} style={{ '--reveal-delay': `${index * 45}ms` }}>
              <Icon size={17} aria-hidden="true" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  const icons = [Server, Database, Workflow, Blocks]
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Tools of the trade"
          title="Technical skills"
          description="A practical toolkit for building, connecting, and maintaining backend systems."
          number="02"
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <article className="skill-card reveal" key={group.title} style={{ '--reveal-delay': `${index * 70}ms` }}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="skill-card-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="tag-list">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="The path so far"
          title="Professional experience"
          description="Hands-on experience across independent work and a professional development team."
          number="03"
        />
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item reveal" key={item.company}>
              <div className="experience-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
              <div className="experience-main">
                <div className="experience-title-row">
                  <div>
                    <p className="eyebrow">{item.company}</p>
                    <h3>{item.role}</h3>
                  </div>
                  <BriefcaseBusiness className="experience-icon" size={21} aria-hidden="true" />
                </div>
                <p className="experience-summary">{item.summary}</p>
                <ul className="experience-highlights">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="Education & additional information"
          title="Background and qualifications"
          description="Academic foundations, languages, certifications, and areas of continued practice."
          number="04"
        />
        <div className="credentials-layout">
          <article className="education-card reveal">
            <span className="education-icon"><GraduationCap size={21} aria-hidden="true" /></span>
            <div>
              <p className="eyebrow">Education</p>
              <h3>{education.degree}</h3>
              <p>Major coursework and study included:</p>
              <ul className="tag-list">
                {education.coursework.map((course) => <li key={course}>{course}</li>)}
              </ul>
            </div>
          </article>
          <div className="credentials-grid">
            <article className="credential-card reveal">
              <p className="eyebrow">Languages</p>
              <ul className="credential-list">
                {additionalInfo.languages.map((language) => <li key={language}>{language}</li>)}
              </ul>
            </article>
            <article className="credential-card reveal">
              <p className="eyebrow">Certifications</p>
              <ul className="credential-list">
                {additionalInfo.certifications.map((certification) => <li key={certification}>{certification}</li>)}
              </ul>
            </article>
            <article className="credential-card credential-card-wide reveal">
              <p className="eyebrow">Activities</p>
              <ul className="credential-list credential-list-inline">
                {additionalInfo.activities.map((activity) => <li key={activity}>{activity}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects with purpose"
          description="A selection of platforms and applications shaped by backend systems, integrations, and product needs."
          number="05"
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-${project.tone} reveal`} key={project.title} style={{ '--reveal-delay': `${(index % 2) * 80}ms` }}>
              <div className="project-art">
                <span className="project-index">{project.number} / 05</span>
                <div className="project-art-lines" aria-hidden="true"><i /><i /><i /></div>
                <span className="project-monogram">{project.mark}</span>
                <span className="project-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </div>
              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="tag-list project-tags">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="projects-note"><span className="note-mark">i</span> Project URLs were not provided, so no unverified live or repository links are shown.</p>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="How I can help"
          title="What I do"
          description="Focused backend work that helps teams bring reliable digital experiences to life."
          number="06"
        />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon]
            return (
              <article className="service-card reveal" key={service.title} style={{ '--reveal-delay': `${(index % 3) * 65}ms` }}>
                <span className="service-icon"><Icon size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <ArrowUpRight className="service-arrow" size={17} aria-hidden="true" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim() ?? ''
    const email = formData.get('email')?.toString().trim() ?? ''
    const subject = formData.get('subject')?.toString().trim() ?? ''
    const message = formData.get('message')?.toString().trim() ?? ''
    const body = `From: ${name} (${email})\n\n${message}`
    window.location.href = `mailto:abdulhaseeb7564@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Start a conversation" title="Let’s Build Something Great Together." number="07" />
        <div className="contact-layout">
          <div className="contact-details reveal">
            <p className="contact-lead">Have a project in mind or need a dependable backend partner? I&apos;d be glad to hear what you&apos;re working on.</p>
            <a className="contact-detail" href="mailto:abdulhaseeb7564@gmail.com">
              <span className="contact-detail-icon"><Mail size={18} /></span>
              <span><small>Email me</small><strong>abdulhaseeb7564@gmail.com</strong></span>
              <ArrowUpRight size={16} className="contact-detail-arrow" />
            </a>
            <a className="contact-detail" href="tel:+923349267564">
              <span className="contact-detail-icon"><Phone size={18} /></span>
              <span><small>Call me</small><strong>+92 334 9267564</strong></span>
              <ArrowUpRight size={16} className="contact-detail-arrow" />
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin size={18} /></span>
              <span><small>Based in</small><strong>Karachi, Pakistan</strong></span>
            </div>
            <div className="contact-form-note">
              <span className="note-mark">i</span>
              <p>This form opens a prefilled email draft in your email app. It does not send messages directly; a backend or email service would be needed for direct submission.</p>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me a little about your project..." required /></label>
            <button className="button button-primary form-submit" type="submit">Open email draft <Send size={16} /></button>
          </form>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">AH</span>
            <span className="brand-name">Abdul Haseeb<span className="brand-period">.</span></span>
          </a>
          <p>Backend Developer<br /><span>Karachi, Pakistan</span></p>
          <div className="footer-links">
            <a href="mailto:abdulhaseeb7564@gmail.com">Email <ArrowUpRight size={14} /></a>
            <a href="https://github.com/mrhaseeb425" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
            <a href="https://www.linkedin.com/in/abdul-haseeb-060416398/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Abdul Haseeb. All rights reserved.</span>
          <a href="#home">Back to top <ArrowDownRight size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
