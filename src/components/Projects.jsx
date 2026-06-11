import React, { useState } from 'react';
import { Cpu, Layers, Shield, X, ExternalLink, ShieldAlert, Award } from 'lucide-react';
import './Projects.css';

// SVG Github icon
const GithubIcon = ({ size = 18, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'civic-review',
      title: 'Civic Review Portal',
      category: 'Academic',
      platform: 'Web',
      desc: 'A digital platform allowing citizens to file, upvote, and track municipal grievances directly with local administration.',
      problem: 'Grievance systems in municipalities are slow, offline, and opaque, offering citizens no visibility into queue priority or progress.',
      solution: 'Developed a crowdsourced web app where upvoted tickets bubble up, and administrators post status logs to resolve issues transparently.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: <Shield className="proj-icon text-cyan" />,
      codeLink: '#',
      demoLink: '#'
    },
    {
      id: 'exam-ai',
      title: 'Exam AI',
      category: 'Academic',
      platform: 'Web',
      desc: 'An AI-driven testing application that automatically drafts conceptual questions and grades submissions from course slides.',
      problem: 'Teachers spend hours compiling examination templates and grading short answers manually instead of mentoring students.',
      solution: 'Engineered a system using the Gemini API to analyze slide files, draft custom questionnaires, and grade user answers with semantic NLP evaluations.',
      tags: ['React', 'Gemini API', 'Python', 'FastAPI'],
      icon: <Award className="proj-icon text-purple" />,
      codeLink: '#',
      demoLink: '#'
    },
    {
      id: 'ask-my-pdf',
      title: 'Ask My PDF',
      category: 'Personal',
      platform: 'Web',
      desc: 'A Retrieval-Augmented Generation (RAG) tool that indexes massive PDFs and lets users query content using natural language.',
      problem: 'Students and researchers lose valuable study hours scanning massive multi-hundred page documents to find specific citations.',
      solution: 'Built a pipeline that chunks documents, indexes text embeddings in a local vector database, and uses LLM queries to retrieve relevant pages.',
      tags: ['Next.js', 'LangChain', 'Vector DB', 'Gemini API'],
      icon: <Layers className="proj-icon text-pink" />,
      codeLink: '#',
      demoLink: '#'
    },
    {
      id: 'soloos',
      title: 'SoloOS',
      category: 'Personal',
      platform: 'Mobile',
      desc: 'A productivity-oriented launcher OS environment for Android that schedules routines, note-taking, and active task alerts.',
      problem: 'Standard mobile interfaces are cluttered and designed to maximize screen-time distraction rather than student study focus.',
      solution: 'Built a Kotlin-based launcher with Jetpack Compose featuring a native Focus Mode, background app blocklists, and offline Room DB widgets.',
      tags: ['Kotlin', 'Android SDK', 'Room DB', 'Material 3'],
      icon: <Cpu className="proj-icon text-cyan" />,
      codeLink: '#',
      demoLink: '#'
    },
    {
      id: 'aplora',
      title: 'Aplora',
      category: 'Academic',
      platform: 'Web',
      desc: 'A real-time network topology visualizer and telemetry system mapping node status in distributed networks.',
      problem: 'Administrators face high latency troubleshooting path configurations and socket health across complex clustered servers.',
      solution: 'Constructed an interactive force-directed topology map using D3.js powered by WebSockets to broadcast node pings in real-time.',
      tags: ['React', 'D3.js', 'WebSocket', 'Node.js'],
      icon: <Layers className="proj-icon text-purple" />,
      codeLink: '#',
      demoLink: '#'
    },
    {
      id: 'ocr-icr',
      title: 'OCR ICR Anomaly Detection',
      category: 'Academic',
      platform: 'Web',
      desc: 'An automated computer vision audit system that extracts print and handwriting from ledgers to flag accounting discrepancies.',
      problem: 'Corporate ledger audits are prone to error when manually cross-referencing printed digital sheets with handwritten physical notes.',
      solution: 'Programmed a computer vision pipeline with OpenCV processing and Tesseract OCR to scan ledgers, auto-parse text, and flag mismatches.',
      tags: ['Python', 'OpenCV', 'Tesseract OCR', 'Flask'],
      icon: <ShieldAlert className="proj-icon text-pink" />,
      codeLink: '#',
      demoLink: '#'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-title">
          <h2>Work</h2>
          <p>A selection of projects I've worked on, ranging from web applications to Android apps.</p>
        </div>

        <div className="work-layout-grid">
          {/* Left Side: Project Cards */}
          <div className="project-cards-column">
            {projects.map((p) => (
              <div key={p.id} className="work-card glass-panel" onClick={() => setSelectedProject(p)} style={{ cursor: 'pointer' }}>
                <div className="work-card-header">
                  <div className="icon-wrapper">{p.icon}</div>
                  <div className="work-category-tags">
                    <span className="badge category-badge">{p.category}</span>
                    <span className="badge platform-badge">{p.platform}</span>
                  </div>
                </div>

                <h3 className="work-title">{p.title}</h3>
                <p className="work-desc">{p.desc}</p>

                <div className="work-tech-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                <div className="work-card-footer">
                  <div className="work-links" style={{ display: 'flex', gap: '12px' }}>
                    <a href={p.codeLink} className="link-icon" title="View Code" onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer">
                      <GithubIcon size={18} />
                    </a>
                    <a href={p.demoLink} className="link-icon" title="Live Demo" onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                  <button className="details-link-btn" onClick={(e) => { e.stopPropagation(); setSelectedProject(p); }}>
                    Details &gt;
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Sidebar List */}
          <div className="project-list-sidebar glass-panel">
            <h3 className="sidebar-title">Project List</h3>
            <ul className="sidebar-project-links">
              {projects.map((p) => (
                <li key={p.id} className="sidebar-project-item">
                  <button className="sidebar-project-btn" onClick={() => setSelectedProject(p)}>
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Details Modal Overlay */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal glass-panel" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="modal-header">
              <h3>{selectedProject.title}</h3>
              <button className="modal-close-btn" onClick={() => setSelectedProject(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            {/* Modal Image/Vector Area */}
            <div className="modal-visual-area">
              <div className="visual-graphic">
                <Award size={48} className="text-primary-color" />
                <span>{selectedProject.title} Schematic Diagram</span>
              </div>
            </div>

            {/* Modal Tags Line */}
            <div className="modal-tags-row">
              <div className="modal-category-badges">
                <span className="badge category-badge">{selectedProject.category}</span>
                <span className="badge platform-badge">{selectedProject.platform}</span>
              </div>

              {/* Action Buttons */}
              <div className="modal-action-buttons">
                <a href={selectedProject.codeLink} className="modal-btn btn-secondary">
                  <GithubIcon size={16} /> View Code
                </a>
                <a href={selectedProject.demoLink} className="modal-btn btn-primary">
                  Live Demo <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Description */}
            <p className="modal-description">{selectedProject.desc}</p>

            {/* Two-Column Problem & Solution */}
            <div className="modal-details-columns">
              <div className="modal-col">
                <h4>Problem</h4>
                <p>{selectedProject.problem}</p>
              </div>
              <div className="modal-col">
                <h4>Solution</h4>
                <p>{selectedProject.solution}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
