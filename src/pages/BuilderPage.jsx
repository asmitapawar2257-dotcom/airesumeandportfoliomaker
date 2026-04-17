import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, GraduationCap, Code, FolderOpen, Briefcase,
  Award, Trophy, ChevronLeft, ChevronRight, Eye,
  Plus, X, Check, Sparkles
} from 'lucide-react'
import Navbar from '../components/Navbar'
import { useResume } from '../context/ResumeContext'

const steps = [
  { icon: User, label: 'Personal Info', key: 'personal' },
  { icon: GraduationCap, label: 'Education', key: 'education' },
  { icon: Code, label: 'Skills', key: 'skills' },
  { icon: FolderOpen, label: 'Projects', key: 'projects' },
  { icon: Briefcase, label: 'Experience', key: 'experience' },
  { icon: Award, label: 'Certifications', key: 'certifications' },
  { icon: Trophy, label: 'Achievements', key: 'achievements' },
]

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
}

function TagsInput({ tags, onChange, placeholder }) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const val = input.trim()
    if (val && !tags.includes(val)) {
      onChange([...tags, val])
      setInput('')
    }
  }

  const removeTag = (idx) => {
    onChange(tags.filter((_, i) => i !== idx))
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && !input && tags.length) {
      removeTag(tags.length - 1)
    }
  }

  return (
    <div className="tags-container">
      {tags.map((t, i) => (
        <span key={i} className="tag">
          {t}
          <span className="tag-remove" onClick={() => removeTag(i)}>×</span>
        </span>
      ))}
      <input
        className="tags-input"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKey}
        onBlur={addTag}
        placeholder={tags.length === 0 ? placeholder : ''}
      />
    </div>
  )
}

export default function BuilderPage() {
  const navigate = useNavigate()
  const {
    resumeData, currentStep, setCurrentStep,
    updateField, updateArrayItem, addArrayItem, removeArrayItem, updateSkills
  } = useResume()

  const [direction, setDirection] = useState(1)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const goToStep = (idx) => {
    setDirection(idx > currentStep ? 1 : -1)
    if (currentStep < idx) {
      setCompletedSteps(prev => new Set([...prev, currentStep]))
    }
    setCurrentStep(idx)
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps(prev => new Set([...prev, currentStep]))
      goToStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) goToStep(currentStep - 1)
  }

  const handlePreview = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]))
    navigate('/preview')
  }

  const renderStep = () => {
    switch (steps[currentStep].key) {
      case 'personal':
        return (
          <div>
            <h2 className="form-section-title">Personal Information</h2>
            <p className="form-section-desc">Tell us about yourself. This appears at the top of your resume.</p>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="John Doe" value={resumeData.personal.fullName} onChange={e => updateField('personal', 'fullName', e.target.value)} id="input-fullname" />
              </div>
              <div className="form-group">
                <label className="form-label">Professional Title</label>
                <input className="form-input" placeholder="Full Stack Developer" value={resumeData.personal.title} onChange={e => updateField('personal', 'title', e.target.value)} id="input-title" />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="john@example.com" value={resumeData.personal.email} onChange={e => updateField('personal', 'email', e.target.value)} id="input-email" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" placeholder="+1 (555) 123-4567" value={resumeData.personal.phone} onChange={e => updateField('personal', 'phone', e.target.value)} id="input-phone" />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" placeholder="San Francisco, CA" value={resumeData.personal.location} onChange={e => updateField('personal', 'location', e.target.value)} id="input-location" />
              </div>
              <div className="form-group">
                <label className="form-label">Website</label>
                <input className="form-input" placeholder="https://johndoe.dev" value={resumeData.personal.website} onChange={e => updateField('personal', 'website', e.target.value)} id="input-website" />
              </div>
              <div className="form-group">
                <label className="form-label">LinkedIn</label>
                <input className="form-input" placeholder="linkedin.com/in/johndoe" value={resumeData.personal.linkedin} onChange={e => updateField('personal', 'linkedin', e.target.value)} id="input-linkedin" />
              </div>
              <div className="form-group">
                <label className="form-label">GitHub</label>
                <input className="form-input" placeholder="github.com/johndoe" value={resumeData.personal.github} onChange={e => updateField('personal', 'github', e.target.value)} id="input-github" />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Professional Summary</label>
                <textarea className="form-input form-textarea" placeholder="Passionate full-stack developer with 5+ years of experience building scalable web applications..." value={resumeData.personal.summary} onChange={e => updateField('personal', 'summary', e.target.value)} id="input-summary" />
                <span className="form-hint">Write 2-3 sentences about your professional background and goals.</span>
              </div>
            </div>
          </div>
        )

      case 'education':
        return (
          <div>
            <h2 className="form-section-title">Education</h2>
            <p className="form-section-desc">Add your educational background, starting with the most recent.</p>
            <div className="repeater">
              {resumeData.education.map((edu, i) => (
                <div key={i} className="repeater-item">
                  {resumeData.education.length > 1 && (
                    <button className="repeater-remove" onClick={() => removeArrayItem('education', i)} aria-label="Remove education">
                      <X size={16} />
                    </button>
                  )}
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Degree</label>
                      <input className="form-input" placeholder="B.Tech in Computer Science" value={edu.degree} onChange={e => updateArrayItem('education', i, 'degree', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Institution</label>
                      <input className="form-input" placeholder="MIT" value={edu.institution} onChange={e => updateArrayItem('education', i, 'institution', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Year</label>
                      <input className="form-input" placeholder="2020 - 2024" value={edu.year} onChange={e => updateArrayItem('education', i, 'year', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GPA (Optional)</label>
                      <input className="form-input" placeholder="3.8 / 4.0" value={edu.gpa} onChange={e => updateArrayItem('education', i, 'gpa', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Description (Optional)</label>
                      <textarea className="form-input form-textarea" placeholder="Relevant coursework, achievements, activities..." value={edu.description} onChange={e => updateArrayItem('education', i, 'description', e.target.value)} style={{ minHeight: '70px' }} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="repeater-add" onClick={() => addArrayItem('education', { degree: '', institution: '', year: '', gpa: '', description: '' })} id="add-education">
                <Plus size={16} /> Add Education
              </button>
            </div>
          </div>
        )

      case 'skills':
        return (
          <div>
            <h2 className="form-section-title">Skills</h2>
            <p className="form-section-desc">Add your technical and professional skills. Press Enter or comma to add each skill.</p>
            <div className="form-group">
              <label className="form-label">Your Skills</label>
              <TagsInput tags={resumeData.skills} onChange={updateSkills} placeholder="e.g. JavaScript, React, Node.js, Python..." />
              <span className="form-hint">Type a skill and press Enter to add it. Click × to remove.</span>
            </div>

            <div style={{ marginTop: '24px' }}>
              <label className="form-label" style={{ marginBottom: '12px' }}>
                <Sparkles size={14} /> Quick Add Popular Skills
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'Java', 'SQL', 'Git', 'AWS', 'Docker', 'MongoDB', 'HTML/CSS', 'C++', 'Figma', 'Agile', 'Machine Learning'].map(skill => (
                  <button
                    key={skill}
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      if (!resumeData.skills.includes(skill)) {
                        updateSkills([...resumeData.skills, skill])
                      }
                    }}
                    style={{ opacity: resumeData.skills.includes(skill) ? 0.4 : 1 }}
                    disabled={resumeData.skills.includes(skill)}
                  >
                    {resumeData.skills.includes(skill) ? <Check size={12} /> : <Plus size={12} />} {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 'projects':
        return (
          <div>
            <h2 className="form-section-title">Projects</h2>
            <p className="form-section-desc">Showcase your best work. Include personal, academic, or open source projects.</p>
            <div className="repeater">
              {resumeData.projects.map((proj, i) => (
                <div key={i} className="repeater-item">
                  {resumeData.projects.length > 1 && (
                    <button className="repeater-remove" onClick={() => removeArrayItem('projects', i)} aria-label="Remove project">
                      <X size={16} />
                    </button>
                  )}
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Project Name</label>
                      <input className="form-input" placeholder="E-Commerce Platform" value={proj.name} onChange={e => updateArrayItem('projects', i, 'name', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Link (Optional)</label>
                      <input className="form-input" placeholder="https://github.com/..." value={proj.link} onChange={e => updateArrayItem('projects', i, 'link', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Technologies Used</label>
                      <input className="form-input" placeholder="React, Node.js, MongoDB, Stripe" value={proj.technologies} onChange={e => updateArrayItem('projects', i, 'technologies', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Description</label>
                      <textarea className="form-input form-textarea" placeholder="Built a full-stack e-commerce platform with user auth, product catalog, cart management, and payment processing..." value={proj.description} onChange={e => updateArrayItem('projects', i, 'description', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="repeater-add" onClick={() => addArrayItem('projects', { name: '', description: '', technologies: '', link: '' })} id="add-project">
                <Plus size={16} /> Add Project
              </button>
            </div>
          </div>
        )

      case 'experience':
        return (
          <div>
            <h2 className="form-section-title">Work Experience</h2>
            <p className="form-section-desc">Add your professional experience, starting with the most recent position.</p>
            <div className="repeater">
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="repeater-item">
                  {resumeData.experience.length > 1 && (
                    <button className="repeater-remove" onClick={() => removeArrayItem('experience', i)} aria-label="Remove experience">
                      <X size={16} />
                    </button>
                  )}
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Role / Title</label>
                      <input className="form-input" placeholder="Senior Full Stack Developer" value={exp.role} onChange={e => updateArrayItem('experience', i, 'role', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company</label>
                      <input className="form-input" placeholder="Google" value={exp.company} onChange={e => updateArrayItem('experience', i, 'company', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Duration</label>
                      <input className="form-input" placeholder="Jan 2022 - Present" value={exp.duration} onChange={e => updateArrayItem('experience', i, 'duration', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Description</label>
                      <textarea className="form-input form-textarea" placeholder="Led development of microservices architecture, reducing API response times by 40%. Mentored junior developers and conducted code reviews..." value={exp.description} onChange={e => updateArrayItem('experience', i, 'description', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="repeater-add" onClick={() => addArrayItem('experience', { role: '', company: '', duration: '', description: '' })} id="add-experience">
                <Plus size={16} /> Add Experience
              </button>
            </div>
          </div>
        )

      case 'certifications':
        return (
          <div>
            <h2 className="form-section-title">Certifications</h2>
            <p className="form-section-desc">Include relevant professional certifications and licenses.</p>
            <div className="repeater">
              {resumeData.certifications.map((cert, i) => (
                <div key={i} className="repeater-item">
                  {resumeData.certifications.length > 1 && (
                    <button className="repeater-remove" onClick={() => removeArrayItem('certifications', i)} aria-label="Remove certification">
                      <X size={16} />
                    </button>
                  )}
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Certification Name</label>
                      <input className="form-input" placeholder="AWS Solutions Architect" value={cert.name} onChange={e => updateArrayItem('certifications', i, 'name', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Issuing Organization</label>
                      <input className="form-input" placeholder="Amazon Web Services" value={cert.issuer} onChange={e => updateArrayItem('certifications', i, 'issuer', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Year</label>
                      <input className="form-input" placeholder="2023" value={cert.year} onChange={e => updateArrayItem('certifications', i, 'year', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="repeater-add" onClick={() => addArrayItem('certifications', { name: '', issuer: '', year: '' })} id="add-certification">
                <Plus size={16} /> Add Certification
              </button>
            </div>
          </div>
        )

      case 'achievements':
        return (
          <div>
            <h2 className="form-section-title">Achievements</h2>
            <p className="form-section-desc">Highlight your notable achievements, awards, or recognition.</p>
            <div className="repeater">
              {resumeData.achievements.map((ach, i) => (
                <div key={i} className="repeater-item">
                  {resumeData.achievements.length > 1 && (
                    <button className="repeater-remove" onClick={() => removeArrayItem('achievements', i)} aria-label="Remove achievement">
                      <X size={16} />
                    </button>
                  )}
                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label className="form-label">Achievement Title</label>
                      <input className="form-input" placeholder="First Place, National Hackathon 2023" value={ach.title} onChange={e => updateArrayItem('achievements', i, 'title', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Description (Optional)</label>
                      <textarea className="form-input form-textarea" placeholder="Led a team of 4 to build an AI-powered healthcare solution in 48 hours..." value={ach.description} onChange={e => updateArrayItem('achievements', i, 'description', e.target.value)} style={{ minHeight: '70px' }} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="repeater-add" onClick={() => addArrayItem('achievements', { title: '', description: '' })} id="add-achievement">
                <Plus size={16} /> Add Achievement
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div>
      <Navbar />
      <div className="builder-layout">
        {/* Sidebar */}
        <aside className="builder-sidebar">
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
              Build Your Resume
            </h3>
          </div>

          <div className="step-nav">
            {steps.map((step, i) => (
              <button
                key={i}
                className={`step-nav-item ${i === currentStep ? 'active' : ''} ${completedSteps.has(i) ? 'completed' : ''}`}
                onClick={() => goToStep(i)}
                id={`step-nav-${step.key}`}
              >
                <div className="step-nav-dot">
                  {completedSteps.has(i) ? <Check size={14} /> : <step.icon size={14} />}
                </div>
                {step.label}
              </button>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid var(--color-border)' }}>
            <button className="btn btn-primary" onClick={handlePreview} style={{ width: '100%' }} id="preview-resume-btn">
              <Eye size={16} /> Preview Resume
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="builder-main">
          <div className="form-section">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            <div className="form-actions">
              <button
                className="btn btn-secondary"
                onClick={prevStep}
                disabled={currentStep === 0}
                style={{ opacity: currentStep === 0 ? 0.4 : 1 }}
                id="btn-prev-step"
              >
                <ChevronLeft size={16} /> Previous
              </button>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  Step {currentStep + 1} of {steps.length}
                </span>
              </div>

              {currentStep < steps.length - 1 ? (
                <button className="btn btn-primary" onClick={nextStep} id="btn-next-step">
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={handlePreview} id="btn-finish">
                  <Eye size={16} /> Preview Resume
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
