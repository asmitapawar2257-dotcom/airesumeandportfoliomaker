import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Sparkles, FileText, Globe, Wand2, Download, Layout, 
  Palette, Zap, ArrowRight, ChevronRight, Star, Users, File,
  Menu, X
} from 'lucide-react'
import Navbar from '../components/Navbar'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
}

const features = [
  { icon: FileText, title: 'Smart Resume Builder', desc: 'Fill in your details in plain English. Our AI formats everything into a stunning professional resume automatically.' },
  { icon: Palette, title: 'Multiple Templates', desc: 'Choose from beautifully crafted templates — Modern, Classic, or Minimal. Each designed to impress recruiters.' },
  { icon: Download, title: 'PDF Export', desc: 'Download your polished resume as a high-quality PDF, ready to send to any employer or upload to job boards.' },
  { icon: Globe, title: 'Portfolio Generator', desc: 'Automatically create a personal portfolio website from your resume data. Share your work with the world.' },
  { icon: Wand2, title: 'AI Suggestions', desc: 'Get intelligent suggestions to improve your resume content. Better wording, stronger action verbs, measurable results.' },
  { icon: Zap, title: 'Instant Preview', desc: 'See your resume update in real-time as you type. Switch between templates instantly with live preview.' },
]

const steps = [
  { num: 1, title: 'Fill Your Details', desc: 'Enter your information step by step — personal info, education, skills, projects, and experience.' },
  { num: 2, title: 'Choose Template', desc: 'Pick from our curated collection of professional resume templates designed for different industries.' },
  { num: 3, title: 'AI Enhancement', desc: 'Let AI polish your content with stronger action verbs, better formatting, and professional language.' },
  { num: 4, title: 'Export & Share', desc: 'Download your resume as a PDF or generate a personal portfolio website to share with employers.' },
]

export default function LandingPage() {
  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-bg-gradient g1" />
          <div className="hero-bg-gradient g2" />
          <div className="hero-bg-gradient g3" />
          <div className="hero-grid" />
        </div>

        <div className="container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="badge hero-badge">
                <Sparkles size={12} /> AI-Powered Resume Builder
              </span>
            </motion.div>

            <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
              Build Your Dream Resume<br />
              <span className="gradient-text">In Minutes, Not Hours</span>
            </motion.h1>

            <motion.p className="hero-subtitle" variants={fadeUp} custom={2}>
              Create professional resumes and stunning portfolio websites effortlessly. 
              Just fill in your details — our AI handles the rest.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp} custom={3}>
              <Link to="/builder" className="btn btn-primary btn-lg" id="cta-hero">
                Start Building <ArrowRight size={18} />
              </Link>
              <a href="#features" className="btn btn-secondary btn-lg" id="cta-features">
                See Features <ChevronRight size={18} />
              </a>
            </motion.div>

            <motion.div className="hero-stats" variants={fadeUp} custom={4}>
              <div>
                <div className="hero-stat-value gradient-text">10K+</div>
                <div className="hero-stat-label">Resumes Created</div>
              </div>
              <div>
                <div className="hero-stat-value gradient-text">50+</div>
                <div className="hero-stat-label">Templates</div>
              </div>
              <div>
                <div className="hero-stat-value gradient-text">98%</div>
                <div className="hero-stat-label">Satisfaction Rate</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>
              <Zap size={12} /> Features
            </span>
            <h2>Everything You Need to<br /><span className="gradient-text">Land Your Dream Job</span></h2>
            <p>Powerful tools that transform your career story into polished, professional documents — no design skills required.</p>
          </motion.div>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {features.map((f, i) => (
              <motion.div key={i} className="card feature-card" variants={fadeUp} custom={i}>
                <div className="feature-icon">
                  <f.icon size={22} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>
              <Layout size={12} /> How It Works
            </span>
            <h2>Four Simple Steps to<br /><span className="gradient-text">Your Perfect Resume</span></h2>
            <p>From blank page to polished resume in minutes. No design skills needed — we handle everything.</p>
          </motion.div>

          <motion.div
            className="steps-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {steps.map((s, i) => (
              <motion.div key={i} className="step-card" variants={fadeUp} custom={i}>
                <div className="step-number">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="section" id="templates">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <span className="badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>
              <Palette size={12} /> Templates
            </span>
            <h2>Professionally Designed<br /><span className="gradient-text">Resume Templates</span></h2>
            <p>Each template is crafted to pass ATS scanners while looking stunning to human recruiters.</p>
          </motion.div>

          <motion.div
            className="templates-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {[
              { name: 'Modern', desc: 'Bold header with gradient accent. Perfect for tech & creative roles.', color: '#6366f1' },
              { name: 'Classic', desc: 'Timeless elegance with serif touches. Ideal for corporate & finance.', color: '#1f2937' },
              { name: 'Minimal', desc: 'Clean and lightweight. Great for design, UX & modern startups.', color: '#9ca3af' },
            ].map((t, i) => (
              <motion.div key={i} className="card template-card" variants={fadeUp} custom={i}>
                <div className="template-preview">
                  <div className="template-preview-content">
                    <div style={{ background: t.color, height: '30%', borderRadius: '4px 4px 0 0', margin: '-16px -16px 12px', padding: '16px' }}>
                      <div style={{ width: '60%', height: '10px', background: 'rgba(255,255,255,0.5)', borderRadius: '4px', marginBottom: '6px' }} />
                      <div style={{ width: '40%', height: '6px', background: 'rgba(255,255,255,0.3)', borderRadius: '4px' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ width: '50%', height: '6px', background: t.color, borderRadius: '4px', opacity: 0.6 }} />
                      <div style={{ width: '100%', height: '4px', background: '#e5e7eb', borderRadius: '4px' }} />
                      <div style={{ width: '90%', height: '4px', background: '#e5e7eb', borderRadius: '4px' }} />
                      <div style={{ width: '95%', height: '4px', background: '#e5e7eb', borderRadius: '4px' }} />
                      <div style={{ width: '50%', height: '6px', background: t.color, borderRadius: '4px', opacity: 0.6, marginTop: '8px' }} />
                      <div style={{ width: '100%', height: '4px', background: '#e5e7eb', borderRadius: '4px' }} />
                      <div style={{ width: '85%', height: '4px', background: '#e5e7eb', borderRadius: '4px' }} />
                    </div>
                  </div>
                </div>
                <div className="template-info">
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <h2>Ready to Build Your<br /><span className="gradient-text">Perfect Resume?</span></h2>
            <p>Join thousands of professionals who've landed their dream jobs with our AI-powered tools.</p>
            <Link to="/builder" className="btn btn-primary btn-lg" id="cta-bottom">
              Get Started Free <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="navbar-logo">
                <div className="navbar-logo-icon">⚡</div>
                ResumeAI
              </div>
              <p>Build professional resumes and portfolio websites with the power of AI. Free, fast, and beautiful.</p>
            </div>
            <div className="footer-col">
              <h4>Product</h4>
              <Link to="/builder">Resume Builder</Link>
              <Link to="/preview">Templates</Link>
              <Link to="/portfolio">Portfolio</Link>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#templates">Templates</a>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <a href="#">Twitter</a>
              <a href="#">GitHub</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ResumeAI. All rights reserved.</span>
            <span>Built with ❤️ and AI</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
