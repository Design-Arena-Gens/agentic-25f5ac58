'use client'

import { useState, useEffect } from 'react'
import './globals.css'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const skills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'UI/UX Design',
    'Cloud Computing', 'AI/ML', 'Blockchain', 'Cybersecurity'
  ]

  const projects = [
    { title: 'Neural Network Visualizer', tech: 'React + TensorFlow.js', year: '2024' },
    { title: 'Quantum Computing Simulator', tech: 'Python + Qiskit', year: '2024' },
    { title: 'Decentralized App Platform', tech: 'Solidity + Web3', year: '2023' },
    { title: 'AI Code Assistant', tech: 'GPT-4 + FastAPI', year: '2023' }
  ]

  return (
    <>
      <div
        className="cursor-glow"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      <nav className="nav">
        <div className="nav-logo">{"<DEV/>"}</div>
        <div className="nav-links">
          <a href="#home" onClick={() => setActiveSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</a>
          <a href="#about" onClick={() => setActiveSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</a>
          <a href="#projects" onClick={() => setActiveSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
          <a href="#contact" onClick={() => setActiveSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
        </div>
      </nav>

      <main className="container">
        <section id="home" className="hero">
          <div className="glitch-wrapper">
            <h1 className="glitch" data-text="HELLO, I'M">HELLO, I'M</h1>
          </div>
          <div className="name-container">
            <h2 className="neon-text">YOUR NAME</h2>
          </div>
          <p className="subtitle">
            <span className="typing-text">Full-Stack Developer | AI Enthusiast | Future Builder</span>
          </p>
          <div className="cta-buttons">
            <button className="btn-primary">View My Work</button>
            <button className="btn-secondary">Download CV</button>
          </div>
          <div className="scroll-indicator">
            <div className="scroll-arrow"></div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="section-header">
            <h2 className="section-title">ABOUT_ME.exe</h2>
            <div className="title-line"></div>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <div className="card-glow"></div>
              <div className="card-content">
                <h3>Who Am I?</h3>
                <p>
                  A passionate developer exploring the intersection of technology and innovation.
                  I specialize in building cutting-edge applications that push the boundaries of
                  what's possible in the digital realm.
                </p>
                <p>
                  With expertise in modern web technologies, artificial intelligence, and blockchain,
                  I create solutions that are not just functional, but transformative.
                </p>
              </div>
            </div>

            <div className="about-card">
              <div className="card-glow"></div>
              <div className="card-content">
                <h3>My Mission</h3>
                <p>
                  To leverage technology to solve complex problems and create meaningful impact.
                  I believe in the power of code to shape the future and improve lives.
                </p>
                <div className="stats">
                  <div className="stat">
                    <div className="stat-number">5+</div>
                    <div className="stat-label">Years Experience</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">50+</div>
                    <div className="stat-label">Projects Completed</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">100%</div>
                    <div className="stat-label">Dedication</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="skills-section">
            <h3 className="skills-title">TECHNICAL ARSENAL</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="skill-chip"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="skill-icon">◆</span>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="section-header">
            <h2 className="section-title">FEATURED_PROJECTS.log</h2>
            <div className="title-line"></div>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="project-number">0{index + 1}</div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tech">{project.tech}</p>
                  <div className="project-footer">
                    <span className="project-year">{project.year}</span>
                    <button className="project-link">View Project →</button>
                  </div>
                </div>
                <div className="project-hover-effect"></div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-header">
            <h2 className="section-title">CONNECT.init()</h2>
            <div className="title-line"></div>
          </div>

          <div className="contact-content">
            <p className="contact-text">
              Let's collaborate on something extraordinary. Whether it's a project,
              opportunity, or just a chat about technology.
            </p>

            <div className="contact-grid">
              <a href="mailto:your.email@example.com" className="contact-card">
                <div className="contact-icon">✉</div>
                <div className="contact-label">Email</div>
                <div className="contact-value">your.email@example.com</div>
              </a>

              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-icon">⚡</div>
                <div className="contact-label">GitHub</div>
                <div className="contact-value">@yourusername</div>
              </a>

              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-icon">◆</div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">@yourusername</div>
              </a>

              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-icon">⟡</div>
                <div className="contact-label">Twitter</div>
                <div className="contact-value">@yourusername</div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Your Name. Crafted with code and caffeine.</p>
          <div className="footer-links">
            <a href="#home">Back to Top ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}
