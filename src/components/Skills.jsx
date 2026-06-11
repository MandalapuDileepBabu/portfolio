import React from 'react';
import { Lightbulb, MessageSquare, Users } from 'lucide-react';
import './Skills.css';

// High-Fidelity SVG Icons for Official Logos
const PythonIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const JavaIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const CIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const JsIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const HtmlIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const CssIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const ReactIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const VueIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" alt="Vue" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const NodeIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const NextIcon = () => (
  <img src="https://cdn.simpleicons.org/nextdotjs/ffffff" alt="Next.js" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const MongoIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const SqlIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="SQL" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const FlutterIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" alt="Flutter" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const KotlinIcon = () => (
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" alt="Kotlin" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const NmapIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px', display: 'block' }}>
    <circle cx="12" cy="12" r="10" strokeWidth="2" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v20M2 12h20" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M12 12l6-6" strokeWidth="2.5" />
  </svg>
);

const HydraIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

const MetasploitIcon = () => (
  <img src="https://cdn.simpleicons.org/metasploit/3B82F6" alt="Metasploit" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

const WiresharkIcon = () => (
  <img src="https://cdn.simpleicons.org/wireshark/1679C6" alt="Wireshark" style={{ width: '28px', height: '28px', objectFit: 'contain', display: 'block' }} />
);

export default function Skills() {
  const programmingSkills = [
    { name: 'C', icon: <CIcon />, color: '#00599C', glow: 'rgba(0, 89, 156, 0.25)' },
    { name: 'Java', icon: <JavaIcon />, color: '#007396', glow: 'rgba(0, 115, 150, 0.25)' },
    { name: 'Python', icon: <PythonIcon />, color: '#3776AB', glow: 'rgba(55, 118, 171, 0.25)' }
  ];

  const webDevSkills = [
    { name: 'HTML5', icon: <HtmlIcon />, color: '#E34F26', glow: 'rgba(227, 79, 38, 0.25)' },
    { name: 'CSS3', icon: <CssIcon />, color: '#1572B6', glow: 'rgba(21, 114, 182, 0.25)' },
    { name: 'JavaScript', icon: <JsIcon />, color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.2)' },
    { name: 'React', icon: <ReactIcon />, color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.25)' },
    { name: 'Vue', icon: <VueIcon />, color: '#41B883', glow: 'rgba(65, 184, 131, 0.25)' },
    { name: 'Node.js', icon: <NodeIcon />, color: '#339933', glow: 'rgba(51, 153, 51, 0.25)' },
    { name: 'Next.js', icon: <NextIcon />, color: '#ffffff', glow: 'rgba(255, 255, 255, 0.25)' },
    { name: 'MongoDB', icon: <MongoIcon />, color: '#47A248', glow: 'rgba(71, 162, 72, 0.25)' },
    { name: 'SQL', icon: <SqlIcon />, color: '#00758F', glow: 'rgba(0, 117, 143, 0.25)' }
  ];

  const androidDevSkills = [
    { name: 'Flutter', icon: <FlutterIcon />, color: '#02569B', glow: 'rgba(2, 86, 155, 0.25)' },
    { name: 'Kotlin', icon: <KotlinIcon />, color: '#7F52FF', glow: 'rgba(127, 82, 255, 0.25)' }
  ];

  const cybersecuritySkills = [
    { name: 'Nmap', icon: <NmapIcon />, color: '#22C55E', glow: 'rgba(34, 197, 94, 0.25)' },
    { name: 'Hydra', icon: <HydraIcon />, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.25)' },
    { name: 'Metasploit', icon: <MetasploitIcon />, color: '#3B82F6', glow: 'rgba(59, 130, 246, 0.25)' },
    { name: 'Wireshark', icon: <WiresharkIcon />, color: '#3F83F8', glow: 'rgba(63, 131, 248, 0.25)' }
  ];

  const softSkills = [
    {
      title: 'Problem Solving',
      desc: 'Approaching challenges with analytical thinking and creative solutions.',
      icon: <Lightbulb size={20} className="soft-skill-icon text-cyan" />
    },
    {
      title: 'Communication',
      desc: 'Articulating complex technical concepts to diverse audiences.',
      icon: <MessageSquare size={20} className="soft-skill-icon text-purple" />
    },
    {
      title: 'Teamwork',
      desc: 'Collaborating effectively in agile environments to achieve common goals.',
      icon: <Users size={20} className="soft-skill-icon text-pink" />
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-title">
          <h2>Skills & Expertise</h2>
          <p>A look at the technical tools and soft skills I bring to the table.</p>
        </div>

        <div className="skills-content">
          {/* Programming Skills Category */}
          <div className="skills-sub-group">
            <h3 className="sub-group-title">Programming Skills</h3>
            <div className="tech-skills-grid">
              {programmingSkills.map((s, idx) => (
                <div 
                  key={idx} 
                  className="tech-skill-card glass-panel"
                  style={{ 
                    '--skill-color': s.color, 
                    '--skill-glow': s.glow 
                  }}
                >
                  <div className="tech-icon-container">{s.icon}</div>
                  <span className="tech-skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Web Development Category */}
          <div className="skills-sub-group" style={{ marginTop: '40px' }}>
            <h3 className="sub-group-title">Web Development</h3>
            <div className="tech-skills-grid">
              {webDevSkills.map((s, idx) => (
                <div 
                  key={idx} 
                  className="tech-skill-card glass-panel"
                  style={{ 
                    '--skill-color': s.color, 
                    '--skill-glow': s.glow 
                  }}
                >
                  <div className="tech-icon-container">{s.icon}</div>
                  <span className="tech-skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Android Development Category */}
          <div className="skills-sub-group" style={{ marginTop: '40px' }}>
            <h3 className="sub-group-title">Android Development</h3>
            <div className="tech-skills-grid">
              {androidDevSkills.map((s, idx) => (
                <div 
                  key={idx} 
                  className="tech-skill-card glass-panel"
                  style={{ 
                    '--skill-color': s.color, 
                    '--skill-glow': s.glow 
                  }}
                >
                  <div className="tech-icon-container">{s.icon}</div>
                  <span className="tech-skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cybersecurity Category */}
          <div className="skills-sub-group" style={{ marginTop: '40px' }}>
            <h3 className="sub-group-title">Cybersecurity Tools</h3>
            <div className="tech-skills-grid">
              {cybersecuritySkills.map((s, idx) => (
                <div 
                  key={idx} 
                  className="tech-skill-card glass-panel"
                  style={{ 
                    '--skill-color': s.color, 
                    '--skill-glow': s.glow 
                  }}
                >
                  <div className="tech-icon-container">{s.icon}</div>
                  <span className="tech-skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills Section */}
          <div className="skills-sub-group" style={{ marginTop: '50px' }}>
            <h3 className="sub-group-title">Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((s, idx) => (
                <div key={idx} className="soft-skill-card glass-panel">
                  <div className="soft-card-header">
                    {s.icon}
                    <h4>{s.title}</h4>
                  </div>
                  <p className="soft-skill-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
