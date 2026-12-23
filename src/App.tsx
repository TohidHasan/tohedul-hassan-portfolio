import { useState } from 'react'
import { Header } from './components/Header'
import { Portrait } from './components/Portrait'
import { RouteMap } from './components/RouteMap'
import { education, experience, facts, languages, profile, projects, services, skills, training } from './data/profile'

function CopyEmail() {
  const [status, setStatus] = useState('Copy address')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Address copied')
    } catch {
      setStatus('Select the address to copy it')
    }
    setTimeout(() => setStatus('Copy address'), 2500)
  }
  return <button className="button quiet" type="button" onClick={copy} aria-live="polite">{status}</button>
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="hero-role">{profile.role}, {profile.location}</p>
            <h1>I build the systems money moves through.</h1>
            <p className="lead">{profile.summary}</p>
            <div className="actions">
              <a className="button" href={`mailto:${profile.email}`}>Email me</a>
              <a className="button quiet" href={profile.cv} download>Download CV</a>
            </div>
          </div>
          <Portrait name={profile.name} />
        </section>

        <dl className="facts wrap">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <section className="payments" id="payments">
          <div className="wrap">
            <div className="section-head">
              <h2>Payment routes I have built</h2>
              <p>Four kinds of money movement from my work on BankUltimus, a core banking product, simplified to show what connects to what.</p>
            </div>
            <RouteMap />
          </div>
        </section>

        <section className="wrap" id="projects">
          <div className="section-head">
            <h2>Selected projects</h2>
            <p>My work is confidential and lives in company repositories, so there is no public source code. I can describe my role and approach.</p>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <div className="project-title">
                  <h3>{p.name}</h3>
                  <p>{p.context}</p>
                  <p>{p.year}</p>
                </div>
                <div className="project-body">
                  <p className="project-summary">{p.summary}</p>
                  <ul>{p.work.map((w) => <li key={w}>{w}</li>)}</ul>
                  <p className="stack">{p.stack.join(', ')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" id="services">
          <div className="section-head"><h2>How I can help</h2></div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="stack">{s.tools.join(', ')}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="experience">
          <div className="section-head"><h2>Experience</h2></div>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company}>
                <div className="when">
                  <p>{job.dates}</p>
                  <p>{job.place}</p>
                </div>
                <div className="job">
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap" id="skills">
          <div className="section-head"><h2>Skills</h2></div>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <div className="learning">
            <div>
              <h3>Education</h3>
              <p><strong>{education.degree}</strong><br />{education.school}, {education.year}</p>
              <h3>Languages</h3>
              <p>{languages}</p>
            </div>
            <div>
              <h3>Training</h3>
              <ul>
                {training.map((t) => (
                  <li key={t.name}><strong>{t.name}</strong><br />{t.by}, {t.year}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Building something in banking, payments or enterprise software?</h2>
            <p>Tell me what you are working on and where you need help.</p>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="actions">
              <CopyEmail />
              <a className="button quiet" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button quiet" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              {profile.whatsapp && (
                <a className="button quiet" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  )
}
