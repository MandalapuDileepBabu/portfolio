import React, { useState } from 'react';
import { Award, User, Mail, MapPin, Phone, Trophy, Users, X, ChevronLeft, ChevronRight } from 'lucide-react';
import './About.css';

// Mapping each educational credential, achievement or certification to its default files in public/documents/
const documentMapping = {
  'B.Tech (CSE)': [],
  'Intermediate (MPC)': [],
  'SSC': [],
  'JEE Mains': [],
  'EAMCET': [],
  'Leadership': [],
  'Fundamentals of Cybersecurity (240-hour course)': [],
  'Cybersecurity / IT Virtual Internship Program': []
};

const allDocumentFiles = [];

export default function About() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleCardClick = (title, key) => {
    const defaultImages = documentMapping[key] || documentMapping[title] || [];
    setSelectedCard({
      title,
      images: defaultImages
    });
    setCurrentImageIndex(0);
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? selectedCard.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === selectedCard.images.length - 1 ? 0 : prev + 1));
  };


  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '';
  };

  const education = [
    {
      degree: 'B.Tech (CSE)',
      institution: 'University College of Engineering Kakinada',
      board: 'JNTUK',
      yop: '2027',
      score: '7.6 CGPA'
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Vignan Junior College, Guntur',
      board: 'Board of Intermediate',
      yop: '2023',
      score: '951/1000'
    },
    {
      degree: 'SSC',
      institution: 'ZPHS, Pedda Ambadipudi',
      board: 'State Board',
      yop: '2021',
      score: '599/600'
    }
  ];

  const certifications = [
    {
      title: 'Fundamentals of Cybersecurity (240-hour course)',
      issuer: 'Infosys Springboard'
    },
    {
      title: 'Cybersecurity / IT Virtual Internship Program',
      issuer: 'Virtual Internship Program'
    }
  ];

  const achievements = [
    {
      title: 'JEE Mains',
      desc: 'Secured 95.85 percentile among 1M+ candidates nationwide.',
      icon: <Trophy size={20} className="ach-icon text-cyan" />
    },
    {
      title: 'EAMCET',
      desc: 'Achieved 1750 rank, demonstrating strong analytical and problem-solving skills.',
      icon: <Award size={20} className="ach-icon text-purple" />
    },
    {
      title: 'Leadership',
      desc: 'Led a team of 11 members, ensuring successful execution of a community service project.',
      icon: <Users size={20} className="ach-icon text-pink" />
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
          <p>Aspiring Software Development Engineer based in Kakinada</p>
        </div>

        <div className="about-grid">
          <div className="about-left">
            <p className="bio-text" style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '24px' }}>
              I am an aspiring <strong>Software Development Engineer</strong> with a strong foundation in data structures, algorithms, and full-stack development. I am seeking an internship to design, develop, and optimize scalable systems. I am passionate about building efficient, high-performance applications.
            </p>

            {/* Contact Details Panel */}
            <div className="contact-info-panel glass-panel" style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>mandalapudileep5@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Kakinada</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>+91 7671001020</span>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="profile-placeholder-box glass-panel">
              <User size={96} className="profile-silhouette-icon" />
            </div>
          </div>
        </div>

        {/* Education Sub-Section */}
        <div className="about-sub-section" style={{ marginTop: '50px' }}>
          <h3 className="sub-section-title">Educational Qualifications</h3>
          <div className="education-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {education.map((e, idx) => (
              <div 
                key={idx} 
                className="education-card glass-panel clickable-card" 
                onClick={() => handleCardClick(e.degree, e.degree)}
                style={{ padding: '24px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge category-badge" style={{ fontSize: '0.75rem' }}>{e.degree}</span>
                  <span className="badge platform-badge" style={{ fontSize: '0.75rem' }}>Class of {e.yop}</span>
                </div>
                <h4 style={{ fontSize: '1.1rem', margin: '4px 0 0 0', fontWeight: '700', color: 'var(--text-primary)' }}>{e.institution}</h4>
                <p style={{ margin: '0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{e.board}</p>
                <div style={{ marginTop: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Score:</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--color-primary)' }}>{e.score}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Achievements Sub-Section */}
        <div className="about-sub-section" style={{ marginTop: '50px' }}>
          <h3 className="sub-section-title">Academic Achievements</h3>
          <div className="achievements-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {achievements.map((ach, idx) => (
              <div 
                key={idx} 
                className="achievement-card glass-panel clickable-card" 
                onClick={() => handleCardClick(ach.title, ach.title)}
                style={{ padding: '24px', textAlign: 'left', display: 'flex', gap: '16px', alignItems: 'flex-start', cursor: 'pointer' }}
              >
                <div className="cert-icon-wrapper" style={{ flexShrink: 0 }}>
                  {ach.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', margin: '0 0 6px 0', fontWeight: '700', color: 'var(--text-primary)' }}>{ach.title}</h4>
                  <p style={{ margin: '0', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Sub-Section */}
        <div className="about-sub-section" style={{ marginTop: '50px' }}>
          <h3 className="sub-section-title">Certifications & Internships</h3>
          <div className="certifications-grid">
            {certifications.map((c, idx) => (
              <div 
                key={idx} 
                className="certification-card glass-panel clickable-card" 
                onClick={() => handleCardClick(c.title, c.title)}
                style={{ cursor: 'pointer' }}
              >
                <div className="cert-icon-wrapper">
                  <Award size={20} className="cert-icon" />
                </div>
                <div className="cert-details">
                  <h4>{c.title}</h4>
                  <p>{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Document Viewer Modal Overlay */}
      {selectedCard && (
        <div className="modal-overlay" onClick={() => setSelectedCard(null)}>
          <div className="about-modal glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-area">
                <h3>{selectedCard.title}</h3>
                <span className="modal-subtitle">Document Verification</span>
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedCard(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            {/* Document Image Viewer Area */}
            <div className="about-modal-content">
              {selectedCard.images && selectedCard.images.length > 0 && selectedCard.images[0] !== '' ? (
                <div className="modal-image-wrapper">
                  <img
                    src={selectedCard.images[currentImageIndex]}
                    alt={`${selectedCard.title} Document`}
                    onError={handleImageError}
                  />
                  {selectedCard.images.length > 1 && (
                    <div className="modal-image-nav">
                      <button className="nav-btn prev" onClick={handlePrevImage} aria-label="Previous image">
                        <ChevronLeft size={24} />
                      </button>
                      <button className="nav-btn next" onClick={handleNextImage} aria-label="Next image">
                        <ChevronRight size={24} />
                      </button>
                      <div className="image-counter">
                        {currentImageIndex + 1} / {selectedCard.images.length}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="about-modal-placeholder-blank" style={{ minHeight: '300px', width: '100%' }}>
                  {/* Empty/blank space when no image path is provided */}
                </div>
              )}
            </div>

            {/* Document Browser Info */}
            <div className="modal-footer" style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <span className="file-path-indicator" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                Path: {selectedCard.images[currentImageIndex] || 'None'}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

