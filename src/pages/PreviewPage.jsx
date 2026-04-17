import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Download, Globe, Edit3, Sparkles, RefreshCw,
  ArrowLeft, Mail, Phone, MapPin, ExternalLink
} from 'lucide-react'
import Navbar from '../components/Navbar'
import { useResume } from '../context/ResumeContext'

const templates = [
  { id: 'modern', name: 'Modern', desc: 'Bold & gradient' },
  { id: 'classic', name: 'Classic', desc: 'Timeless elegance' },
  { id: 'minimal', name: 'Minimal', desc: 'Clean & light' },
]

const aiSuggestionSets = {
  summary: [
    'Add measurable achievements like "increased revenue by 30%"',
    'Start with a power verb: "Spearheaded", "Architected", "Pioneered"',
    'Mention years of experience and key specialization areas',
  ],
  experience: [
    'Quantify impact: use numbers and percentages where possible',
    'Lead with action verbs: "Developed", "Implemented", "Optimized"',
    'Focus on outcomes rather than just listing responsibilities',
  ],
  skills: [
    'Group skills by category (Frontend, Backend, DevOps)',
    'List most relevant skills first for your target role',
    'Include both technical and soft skills for balance',
  ],
}

export default function PreviewPage() {
  const navigate = useNavigate()
  const resumeRef = useRef(null)
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResume()
  const [downloading, setDownloading] = useState(false)
  const [aiTopic, setAiTopic] = useState('summary')
  const [toasts, setToasts] = useState([])

  const showToast = (msg, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }

  const handleDownload = async () => {
    setDownloading(true)
    try {
      const html2pdf = (await import('html2pdf.js')).default
      const element = resumeRef.current
      const opt = {
        margin: 0,
        filename: `${resumeData.personal.fullName || 'Resume'}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }
      await html2pdf().set(opt).from(element).save()
      showToast('Resume downloaded successfully!')
    } catch (error) {
      showToast('Download failed. Please try again.', 'error')
    }
    setDownloading(false)
  }

  const d = resumeData
  const hasContent = d.personal.fullName || d.personal.title

  const filteredEducation = d.education.filter(e => e.degree || e.institution)
  const filteredExperience = d.experience.filter(e => e.role || e.company)
  const filteredProjects = d.projects.filter(p => p.name)
  const filteredCerts = d.certifications.filter(c => c.name)
  const filteredAchievements = d.achievements.filter(a => a.title)

  return (
    <div>
      <Navbar />
      <div className="preview-layout">
        {/* Sidebar */}
        <aside className="preview-sidebar">
          <div>
            <button className="btn btn-ghost" onClick={() => navigate('/builder')} style={{ marginBottom: '16px', padding: '8px 0' }} id="back-to-builder">
              <ArrowLeft size={16} /> Back to Editor
            </button>

            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
              Template
            </h3>
            <div className="template-selector">
              {templates.map(t => (
                <button
                  key={t.id}
                  className={`template-option ${selectedTemplate === t.id ? 'active' : ''}`}
                  onClick={() => setSelectedTemplate(t.id)}
                  id={`template-${t.id}`}
                >
                  <span className="template-option-dot" />
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>{t.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
            <button className="btn btn-primary" onClick={handleDownload} disabled={downloading} id="download-resume" style={{ width: '100%' }}>
              <Download size={16} /> {downloading ? 'Generating PDF...' : 'Download PDF'}
            </button>
            <Link to="/portfolio" className="btn btn-secondary" style={{ width: '100%' }} id="view-portfolio">
              <Globe size={16} /> View Portfolio
            </Link>
            <Link to="/builder" className="btn btn-outline" style={{ width: '100%' }} id="edit-resume">
              <Edit3 size={16} /> Edit Resume
            </Link>
          </div>

          {/* AI Panel */}
          <div className="ai-panel">
            <div className="ai-panel-title"><Sparkles size={14} /> AI Suggestions</div>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
              {Object.keys(aiSuggestionSets).map(topic => (
                <button
                  key={topic}
                  className={`btn btn-sm ${aiTopic === topic ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setAiTopic(topic)}
                  style={{ textTransform: 'capitalize', fontSize: '11px' }}
                >
                  {topic}
                </button>
              ))}
            </div>
            {aiSuggestionSets[aiTopic].map((suggestion, i) => (
              <div key={i} className="ai-suggestion" onClick={() => showToast('Suggestion applied!')}>
                💡 {suggestion}
              </div>
            ))}
            <button className="btn btn-outline btn-sm ai-generate-btn" id="regenerate-ai">
              <RefreshCw size={12} /> Regenerate Suggestions
            </button>
          </div>
        </aside>

        {/* Resume Preview */}
        <main className="preview-main">
          <div ref={resumeRef} className={`resume-paper resume-${selectedTemplate}`} id="resume-preview">
            {/* Header */}
            <div className="resume-header">
              <h1>{d.personal.fullName || 'Your Full Name'}</h1>
              <div className="resume-title-text">{d.personal.title || 'Your Professional Title'}</div>
              <div className="resume-contact">
                {d.personal.email && <span><Mail size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />{d.personal.email}</span>}
                {d.personal.phone && <span><Phone size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />{d.personal.phone}</span>}
                {d.personal.location && <span><MapPin size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />{d.personal.location}</span>}
                {d.personal.website && <span><ExternalLink size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />{d.personal.website}</span>}
                {d.personal.linkedin && <span>{d.personal.linkedin}</span>}
                {d.personal.github && <span>{d.personal.github}</span>}
              </div>
            </div>

            {/* Body */}
            <div className="resume-body">
              {/* Summary */}
              {d.personal.summary && (
                <div className="resume-section">
                  <div className="resume-section-title">Professional Summary</div>
                  <p className="resume-item-desc">{d.personal.summary}</p>
                </div>
              )}

              {/* Experience */}
              {filteredExperience.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Experience</div>
                  {filteredExperience.map((exp, i) => (
                    <div key={i} className="resume-item">
                      <div className="resume-item-header">
                        <span className="resume-item-title">{exp.role}</span>
                        <span className="resume-item-date">{exp.duration}</span>
                      </div>
                      <div className="resume-item-subtitle">{exp.company}</div>
                      {exp.description && <p className="resume-item-desc">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              {filteredEducation.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Education</div>
                  {filteredEducation.map((edu, i) => (
                    <div key={i} className="resume-item">
                      <div className="resume-item-header">
                        <span className="resume-item-title">{edu.degree}</span>
                        <span className="resume-item-date">{edu.year}</span>
                      </div>
                      <div className="resume-item-subtitle">{edu.institution}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}</div>
                      {edu.description && <p className="resume-item-desc">{edu.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              {d.skills.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Skills</div>
                  <div className="resume-skills-list">
                    {d.skills.map((skill, i) => (
                      <span key={i} className="resume-skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {filteredProjects.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Projects</div>
                  {filteredProjects.map((proj, i) => (
                    <div key={i} className="resume-item">
                      <div className="resume-item-header">
                        <span className="resume-item-title">{proj.name}</span>
                        {proj.link && <span className="resume-item-date" style={{ fontStyle: 'normal' }}>{proj.link}</span>}
                      </div>
                      {proj.technologies && <div className="resume-item-subtitle">{proj.technologies}</div>}
                      {proj.description && <p className="resume-item-desc">{proj.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {/* Certifications */}
              {filteredCerts.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Certifications</div>
                  {filteredCerts.map((cert, i) => (
                    <div key={i} className="resume-item">
                      <div className="resume-item-header">
                        <span className="resume-item-title">{cert.name}</span>
                        <span className="resume-item-date">{cert.year}</span>
                      </div>
                      <div className="resume-item-subtitle">{cert.issuer}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Achievements */}
              {filteredAchievements.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">Achievements</div>
                  {filteredAchievements.map((ach, i) => (
                    <div key={i} className="resume-item">
                      <span className="resume-item-title">{ach.title}</span>
                      {ach.description && <p className="resume-item-desc" style={{ marginTop: '4px' }}>{ach.description}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            className={`toast toast-${toast.type}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
          >
            {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
