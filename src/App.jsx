import { useEffect, useRef, useState } from 'react'
import { certificates, profile, projects, translations } from './data/portfolioData'
import './App.css'

const iconPaths = {
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3" /></>,
  external: <><path d="M15 3h6v6m-11 5L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  check: <path d="m5 12 4 4L19 6" />,
}

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-kicker">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function SocialLink({ href, icon, children }) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer">
      <Icon name={icon} size={17} />
      {children}
      <Icon name="arrow" size={14} className="social-arrow" />
    </a>
  )
}

function ProjectPreview({ variant, image }) {
  return (
    <div className={`project-preview preview-${variant}`} aria-hidden="true">
      {image ? (
        <img className="project-preview-image" src={image} alt="" />
      ) : (
        <div className="preview-window">
          <div className="preview-topbar">
            <span /><span /><span />
            <i />
          </div>
          <div className="preview-content">
            <div className="preview-sidebar">
              <b />
              <span /><span /><span /><span />
            </div>
            <div className="preview-main">
              <div className="preview-greeting"><span /><i /></div>
              <div className="preview-stats">
                <span /><span /><span />
              </div>
              <div className="preview-chart">
                <div><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </div>
      )}
      {!image && <span className="preview-orb" />}
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState('id')
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCertificate, setActiveCertificate] = useState(null)
  const dialogRef = useRef(null)
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const dialog = dialogRef.current
    if (activeCertificate && dialog && !dialog.open) dialog.showModal()
    if (!activeCertificate && dialog?.open) dialog.close()
  }, [activeCertificate])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navbar page-width" aria-label={copy.navLabel}>
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">F<span>.</span></span>
            <span>{profile.shortName}</span>
          </a>

          <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
            {copy.navigation.map((item) => (
              <a href={`#${item.id}`} key={item.id} onClick={closeMenu}>{item.label}</a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="icon-button language-button"
              type="button"
              aria-label={copy.languageToggle}
              onClick={() => setLanguage((current) => current === 'id' ? 'en' : 'id')}
            >
              <Icon name="globe" size={17} />
              <span>{language.toUpperCase()}</span>
            </button>
            <button
              className="icon-button theme-button"
              type="button"
              aria-label={theme === 'dark' ? copy.lightMode : copy.darkMode}
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>
            <button
              className="icon-button menu-button"
              type="button"
              aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow-teal" />
          <div className="hero-glow hero-glow-purple" />
          <div className="page-width hero-layout">
            <div className="hero-copy">
              <span className="availability"><i />{copy.availability}</span>
              <p className="location">{profile.location[language]}</p>
              <h1>{copy.greeting}<br /><span>{profile.name}</span></h1>
              <p className="hero-role">{copy.role}</p>
              <p className="hero-description">{copy.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {copy.viewProjects}<Icon name="arrow" size={16} />
                </a>
                <a className="button button-outline" href={`mailto:${profile.email}`}>{copy.contactMe}</a>
              </div>
              <div className="hero-socials">
                <SocialLink href={profile.linkedin} icon="linkedin">LinkedIn</SocialLink>
                <SocialLink href={profile.github} icon="github">GitHub</SocialLink>
              </div>
            </div>
            <div className="hero-portrait-wrap">
              <div className="portrait-frame">
                <img
                  src="/Foto%20Diri%20Formal.jpeg"
                  alt={copy.portraitAlt}
                  className="portrait-image"
                />
              </div>
              <div className="portrait-caption">
                <span className="caption-dot" />
                <span>{copy.portraitCaption}</span>
                <span className="caption-line" />
              </div>
              <span className="portrait-orbit orbit-one" />
              <span className="portrait-orbit orbit-two" />
            </div>
          </div>
          <div className="hero-bottom page-width">
            <span>{copy.scrollLabel}</span><span className="scroll-line" />
            <span className="hero-index">01 — 04</span>
          </div>
        </section>

        <section className="about-section section-space page-width" id="about">
          <SectionHeading eyebrow={`01 / ${copy.aboutEyebrow}`} title={copy.aboutTitle} />
          <div className="about-layout">
            <p className="about-lead">{copy.aboutLead}</p>
            <div className="about-details">
              <p>{copy.aboutBody}</p>
              <div className="skill-list" aria-label={copy.skillsLabel}>
                {profile.skills.map((skill) => (
                  <span key={skill}><Icon name="check" size={13} />{skill}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="about-stats">
            <div><span className="stat-number">03</span><span>{copy.statProjects}</span></div>
            <div><span className="stat-number">06</span><span>{copy.statCertificates}</span></div>
            <div><span className="stat-number">∞</span><span>{copy.statCuriosity}</span></div>
          </div>
        </section>

        <section className="projects-section section-space" id="projects">
          <div className="page-width">
            <SectionHeading
              eyebrow={`02 / ${copy.projectsEyebrow}`}
              title={copy.projectsTitle}
              description={copy.projectsDescription}
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <div className="project-card-top">
                    <span className="project-number">0{index + 1}</span>
                    <span className="project-type">{project.category[language]}</span>
                  </div>
                  <ProjectPreview variant={project.preview} image={project.image} />
                  <div className="project-info">
                    <div>
                      <h3>{project.title[language]}</h3>
                      <p>{project.description[language]}</p>
                    </div>
                    {project.link ? (
                      <a
                        className="project-arrow"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${copy.openProject} ${project.title[language]}`}
                      >
                        <Icon name="arrow" size={17} />
                      </a>
                    ) : (
                      <span
                        className="project-arrow project-arrow-disabled"
                        aria-label={copy.projectLinkMissing}
                        title={copy.projectLinkMissing}
                      >
                        <Icon name="arrow" size={17} />
                      </span>
                    )}
                  </div>
                  <div className="project-tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <p className="projects-note">{copy.projectsNote}</p>
          </div>
        </section>

        <section className="certificates-section section-space page-width" id="certificates">
          <SectionHeading
            eyebrow={`03 / ${copy.certificatesEyebrow}`}
            title={copy.certificatesTitle}
            description={copy.certificatesDescription}
          />
          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <article className="certificate-card" key={certificate.id}>
                <div className="certificate-top">
                  <span className="certificate-icon"><span>✳</span></span>
                  <span className="certificate-number">CERT. 0{index + 1}</span>
                </div>
                <h3>{certificate.title[language]}</h3>
                <p className="certificate-issuer">{certificate.issuer} <span>•</span> {certificate.year[language]}</p>
                <div className="certificate-actions">
                  <button type="button" onClick={() => setActiveCertificate(certificate)}>
                    <Icon name="external" size={14} />{copy.view}
                  </button>
                  <a href={certificate.file} download>
                    <Icon name="download" size={14} />{copy.download}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="certificate-footnote">{copy.certificateFootnote}</p>
        </section>

        <section className="contact-section section-space" id="contact">
          <div className="contact-glow" />
          <div className="page-width contact-inner">
            <SectionHeading
              eyebrow={`04 / ${copy.contactEyebrow}`}
              title={copy.contactTitle}
              description={copy.contactDescription}
            />
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <Icon name="arrow" size={22} />
            </a>
            <p className="contact-note">{copy.contactNote}</p>
            <div className="contact-bottom">
              <span>{copy.contactPrompt}</span>
              <div className="contact-socials">
                <SocialLink href={profile.linkedin} icon="linkedin">LinkedIn</SocialLink>
                <SocialLink href={profile.github} icon="github">GitHub</SocialLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">F<span>.</span></span></a>
        <p>© 2026 {profile.name}. {copy.footerMade} <span>React</span> + <span>Tailwind CSS</span>.</p>
        <a className="back-top" href="#home" aria-label={copy.backToTop}><Icon name="arrow" size={16} /></a>
      </footer>

      <dialog
        className="certificate-dialog"
        ref={dialogRef}
        onClose={() => setActiveCertificate(null)}
        aria-label={activeCertificate?.title[language]}
      >
        {activeCertificate && (
          <>
            <div className="dialog-toolbar">
              <span>{activeCertificate.title[language]}</span>
              <div>
                <a href={activeCertificate.file} download><Icon name="download" size={15} />{copy.download}</a>
                <button type="button" aria-label={copy.close} onClick={() => dialogRef.current?.close()}>
                  <Icon name="close" size={18} />
                </button>
              </div>
            </div>
            <iframe src={activeCertificate.file} title={activeCertificate.title[language]} />
          </>
        )}
      </dialog>
    </div>
  )
}

export default App
