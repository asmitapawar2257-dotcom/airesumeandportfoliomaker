import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Mail, Phone, MapPin, Globe, Code2,
  Link2, ExternalLink, Code, Briefcase, GraduationCap,
  Award, Trophy, Download
} from 'lucide-react'
import { useResume } from '../context/ResumeContext'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } }
}

export default function PortfolioPage() {
  const { resumeData } = useResume()
  const d = resumeData
  const [activeSection, setActiveSection] = useState('about')

  const initials = d.personal.fullName
    ? d.personal.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AB'

  const filteredEducation = d.education.filter(e => e.degree || e.institution)
  const filteredExperience = d.experience.filter(e => e.role || e.company)
  const filteredProjects = d.projects.filter(p => p.name)
  const filteredCerts = d.certifications.filter(c => c.name)
  const filteredAchievements = d.achievements.filter(a => a.title)

  const sections = [
    { id: 'about', label: 'About', icon: Mail },
    ...(d.skills.length ? [{ id: 'skills', label: 'Skills', icon: Code }] : []),
    ...(filteredExperience.length ? [{ id: 'experience', label: 'Experience', icon: Briefcase }] : []),
    ...(filteredProjects.length ? [{ id: 'projects', label: 'Projects', icon: Code }] : []),
    ...(filteredEducation.length ? [{ id: 'education', label: 'Education', icon: GraduationCap }] : []),
    ...(filteredCerts.length ? [{ id: 'certifications', label: 'Certifications', icon: Award }] : []),
    ...(filteredAchievements.length ? [{ id: 'achievements', label: 'Achievements', icon: Trophy }] : []),
    { id: 'contact', label: 'Contact', icon: Mail },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )

    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  return (
    <div>
      {/* Back Bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
        background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--color-border)', padding: '12px 0'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/preview" className="btn btn-ghost" id="back-to-preview">
            <ArrowLeft size={16} /> Back to Resume
          </Link>
          <Link to="/preview" className="btn btn-primary btn-sm" id="download-from-portfolio">
            <Download size={14} /> Download Resume
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="portfolio-hero" id="about" style={{ paddingTop: '100px' }}>
        <div className="hero-bg">
          <div className="hero-bg-gradient g1" />
          <div className="hero-bg-gradient g2" />
          <div className="hero-bg-gradient g3" />
          <div className="hero-grid" />
        </div>

        <div className="container" style={{ position: 'relative' }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div className="portfolio-avatar animate-pulse-glow" variants={fadeUp}>
              {initials}
            </motion.div>
            <motion.h1 className="portfolio-name" variants={fadeUp} custom={1}>
              {d.personal.fullName || 'Your Name'}
            </motion.h1>
            <motion.div className="portfolio-title-text" variants={fadeUp} custom={2}>
              {d.personal.title || 'Your Professional Title'}
            </motion.div>
            <motion.p className="portfolio-bio" variants={fadeUp} custom={3}>
              {d.personal.summary || 'Your professional summary will appear here. Fill in your details using the resume builder to generate your personal portfolio.'}
            </motion.p>
            <motion.div variants={fadeUp} custom={4} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {d.personal.email && (
                <a href={`mailto:${d.personal.email}`} className="btn btn-secondary btn-sm">
                  <Mail size={14} /> Email
                </a>
              )}
              {d.personal.github && (
                <a href={d.personal.github.startsWith('http') ? d.personal.github : `https://${d.personal.github}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  <Code2 size={14} /> GitHub
                </a>
              )}
              {d.personal.linkedin && (
                <a href={d.personal.linkedin.startsWith('http') ? d.personal.linkedin : `https://${d.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  <Link2 size={14} /> LinkedIn
                </a>
              )}
              {d.personal.website && (
                <a href={d.personal.website.startsWith('http') ? d.personal.website : `https://${d.personal.website}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  <Globe size={14} /> Website
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Navigation */}
      <nav className="portfolio-nav">
        <div className="container">
          <div className="portfolio-nav-inner">
            {sections.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`portfolio-nav-link ${activeSection === s.id ? 'active' : ''}`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Skills */}
      {d.skills.length > 0 && (
        <section className="portfolio-section" id="skills">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Skills & Technologies</span>
              </h2>
            </motion.div>
            <motion.div className="skills-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {d.skills.map((skill, i) => (
                <motion.span key={i} className="skill-badge" variants={fadeUp} custom={i * 0.5}>
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Experience */}
      {filteredExperience.length > 0 && (
        <section className="portfolio-section" id="experience" style={{ background: 'var(--color-bg-secondary)' }}>
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Work Experience</span>
              </h2>
            </motion.div>
            <motion.div className="experience-timeline" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {filteredExperience.map((exp, i) => (
                <motion.div key={i} className="experience-item" variants={fadeUp} custom={i}>
                  <div className="experience-date">{exp.duration}</div>
                  <div className="experience-role">{exp.role}</div>
                  <div className="experience-company">{exp.company}</div>
                  {exp.description && <p className="experience-desc">{exp.description}</p>}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Projects */}
      {filteredProjects.length > 0 && (
        <section className="portfolio-section" id="projects">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Featured Projects</span>
              </h2>
            </motion.div>
            <motion.div className="projects-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {filteredProjects.map((proj, i) => (
                <motion.div key={i} className="card project-card" variants={fadeUp} custom={i}>
                  <h3>{proj.name}</h3>
                  <p>{proj.description}</p>
                  {proj.technologies && (
                    <div className="project-tech">
                      {proj.technologies.split(',').map((tech, j) => (
                        <span key={j}>{tech.trim()}</span>
                      ))}
                    </div>
                  )}
                  {proj.link && (
                    <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ marginTop: '16px' }}>
                      <ExternalLink size={12} /> View Project
                    </a>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Education */}
      {filteredEducation.length > 0 && (
        <section className="portfolio-section" id="education" style={{ background: 'var(--color-bg-secondary)' }}>
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Education</span>
              </h2>
            </motion.div>
            <motion.div className="experience-timeline" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {filteredEducation.map((edu, i) => (
                <motion.div key={i} className="experience-item" variants={fadeUp} custom={i}>
                  <div className="experience-date">{edu.year}</div>
                  <div className="experience-role">{edu.degree}</div>
                  <div className="experience-company">{edu.institution}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}</div>
                  {edu.description && <p className="experience-desc">{edu.description}</p>}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Certifications */}
      {filteredCerts.length > 0 && (
        <section className="portfolio-section" id="certifications">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Certifications</span>
              </h2>
            </motion.div>
            <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {filteredCerts.map((cert, i) => (
                <motion.div key={i} className="card" variants={fadeUp} custom={i} style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div className="contact-card-icon"><Award size={20} /></div>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: '4px' }}>{cert.name}</div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{cert.issuer}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>{cert.year}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Achievements */}
      {filteredAchievements.length > 0 && (
        <section className="portfolio-section" id="achievements" style={{ background: 'var(--color-bg-secondary)' }}>
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className="portfolio-section-title">
                <span className="gradient-text">Achievements</span>
              </h2>
            </motion.div>
            <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              {filteredAchievements.map((ach, i) => (
                <motion.div key={i} className="card" variants={fadeUp} custom={i} style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div className="contact-card-icon" style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.1))', borderColor: 'rgba(245,158,11,0.2)' }}>
                    <Trophy size={20} style={{ color: '#f59e0b' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{ach.title}</div>
                    {ach.description && <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{ach.description}</div>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="portfolio-section" id="contact">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
            <h2 className="portfolio-section-title">
              <span className="gradient-text">Get In Touch</span>
            </h2>
          </motion.div>
          <motion.div className="contact-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {d.personal.email && (
              <motion.a href={`mailto:${d.personal.email}`} className="card contact-card" variants={fadeUp} style={{ textDecoration: 'none' }}>
                <div className="contact-card-icon"><Mail size={20} /></div>
                <div>
                  <div className="contact-card-label">Email</div>
                  <div className="contact-card-value">{d.personal.email}</div>
                </div>
              </motion.a>
            )}
            {d.personal.phone && (
              <motion.div className="card contact-card" variants={fadeUp}>
                <div className="contact-card-icon"><Phone size={20} /></div>
                <div>
                  <div className="contact-card-label">Phone</div>
                  <div className="contact-card-value">{d.personal.phone}</div>
                </div>
              </motion.div>
            )}
            {d.personal.location && (
              <motion.div className="card contact-card" variants={fadeUp}>
                <div className="contact-card-icon"><MapPin size={20} /></div>
                <div>
                  <div className="contact-card-label">Location</div>
                  <div className="contact-card-value">{d.personal.location}</div>
                </div>
              </motion.div>
            )}
            {d.personal.linkedin && (
              <motion.a href={d.personal.linkedin.startsWith('http') ? d.personal.linkedin : `https://${d.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="card contact-card" variants={fadeUp} style={{ textDecoration: 'none' }}>
                <div className="contact-card-icon"><Link2 size={20} /></div>
                <div>
                  <div className="contact-card-label">LinkedIn</div>
                  <div className="contact-card-value">{d.personal.linkedin}</div>
                </div>
              </motion.a>
            )}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Footer */}
      <footer style={{ padding: '32px 0', borderTop: '1px solid var(--color-border)', textAlign: 'center' }}>
        <div className="container">
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            Built with <span style={{ color: 'var(--color-accent-primary-light)' }}>ResumeAI</span> — AI-Powered Resume & Portfolio Builder
          </p>
        </div>
      </footer>
    </div>
  )
}
