import React, { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ShieldCheck, ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const particlesCanvasRef = useRef(null);

  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let nodes = [];
    const maxNodes = 40;
    
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse interactive radius
    let mouse = { x: null, y: null, radius: 180 };
    
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    class NetworkNode {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.vx = Math.random() * 0.3 - 0.15;
        this.vy = Math.random() * 0.3 - 0.15;
        this.color = Math.random() > 0.4 ? '#10b981' : '#3b82f6'; // green/blue nodes
        this.pulse = Math.random() * Math.PI;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulse += 0.02;

        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Push away slightly from mouse
        if (mouse.x !== null && mouse.y !== null) {
          let dx = this.x - mouse.x;
          let dy = this.y - mouse.y;
          let dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            let force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 1.5;
            this.y += (dy / dist) * force * 1.5;
          }
        }
      }

      draw() {
        const sizeMod = this.size + Math.sin(this.pulse) * 0.5;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, sizeMod, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow for nodes
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 4;
      }
    }

    // Initialize nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new NetworkNode());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 0; // Reset shadow blur

      // Draw grid links
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 120) {
            const alpha = (120 - dist) / 120 * 0.12;
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
            
            // Draw a packet flowing along the link
            if (Math.random() < 0.003) {
              ctx.fillStyle = '#10b981';
              ctx.beginPath();
              // Halfway point flow marker
              const fx = nodes[i].x + dx * 0.5;
              const fy = nodes[i].y + dy * 0.5;
              ctx.arc(fx, fy, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Draw nodes
      nodes.forEach(n => {
        n.update();
        n.draw();
      });
      ctx.shadowBlur = 0; // Reset

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section id="home" className="hero-section">
      <canvas ref={particlesCanvasRef} className="particles-canvas" />
      <div className="ambient-glow glow-top" />
      
      <div className="container hero-content">
        <div className="badge-wrapper">
          <span className="hero-badge">
            <ShieldCheck size={14} className="badge-icon" />
            B.Tech CSE Student & Ethical Hacking Enthusiast
          </span>
        </div>
        
        <h1 className="hero-title">
          Aspiring Web Developer & <span className="text-gradient">Systems Explorer</span>
        </h1>
        
        <p className="hero-description">
          I'm a 4th-year B.Tech Computer Science student. I build interactive web applications with React, study low-level architectures for my GATE prep, and explore cybersecurity concepts.
        </p>

        <div className="hero-actions">
          <a href="#console" className="btn-primary">
            Open Lab Console <TerminalIcon size={16} />
          </a>
          <a href="#projects" className="btn-secondary">
            See My Projects <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
