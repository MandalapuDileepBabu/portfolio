import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CyberConsole from './components/CyberConsole';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Skills from './components/Skills';
import HoneycombBackground from './components/HoneycombBackground';
import { ShieldAlert } from 'lucide-react';

function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      setCurrentRoute(hash);
      window.scrollTo(0, 0); // Always reset scroll position on page swap
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Initial load check
    if (!window.location.hash) {
      window.location.hash = '#home';
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Router renderer
  const renderPage = () => {
    switch (currentRoute) {
      case '#home':
        return <Hero />;
      case '#about':
        return <About />;
      case '#skills':
        return <Skills />;
      case '#console':
        return (
          <section style={{ minHeight: '85vh' }}>
            <div className="container">
              <div className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2>Security Audits & Decoder Console</h2>
                <p>Explore real-time cryptographic encoders and interactive audits of major server security vulnerabilities.</p>
              </div>
              <CyberConsole />
            </div>
          </section>
        );
      case '#projects':
        return <Projects />;
      case '#contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <>
      {/* Interactive Cyber Honeycomb Background Grid */}
      <HoneycombBackground />

      {/* Navigation Header */}
      <Header />

      {/* Main Routed Page Content */}
      <main style={{ minHeight: '85vh' }}>
        {renderPage()}
      </main>

      {/* Footer System info */}
      <footer style={{
        backgroundColor: 'transparent',
        borderTop: '1px solid var(--border-color)',
        padding: '30px 24px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 5
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldAlert size={20} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '600' }}>Dileep</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Dileep. Built with React & Cyber CSS. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
