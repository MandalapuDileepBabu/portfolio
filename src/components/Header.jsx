import React, { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    const handleHash = () => {
      setActiveHash(window.location.hash || '#home');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHash);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container container">
        <a href="#home" className="logo">
          <Shield className="logo-icon text-primary-color" />
          <span>Dileep</span>
        </a>

        <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a 
            href="#home" 
            className={activeHash === '#home' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={activeHash === '#about' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a 
            href="#skills" 
            className={activeHash === '#skills' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            Skills
          </a>
          <a 
            href="#console" 
            className={activeHash === '#console' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            Console
          </a>
          <a 
            href="#projects" 
            className={activeHash === '#projects' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            Work
          </a>
          <a 
            href="#contact" 
            className={activeHash === '#contact' ? 'active' : ''} 
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </nav>

        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
