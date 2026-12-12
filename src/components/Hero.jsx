import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TypingEffect from './TypingEffect';
import SyncedTypingEffect from './SyncedTypingEffect';
import { FaGithub } from 'react-icons/fa';
import { FiMail, FiFileText, FiCopy, FiCheck } from 'react-icons/fi';

const HERO_PAIRS = [
  {
    role: 'Web Developer',
    stack: 'MERN & PERN STACK',
  },
  {
    role: 'Full-Stack Builder',
    stack: 'Django REST Framework',
  },
  {
    role: 'Web Developer </> Full-Stack Builder',
    stack: 'MERN & PERN </> Django REST',
  },
];

const Hero = ({ onOpenCV }) => {
  const [nameComplete, setNameComplete] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ahnaf.rasheed.zaki@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-layout">
        <div style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            className="hero-status-pill"
            initial={{ opacity: 0, y: -8 }}
            animate={nameComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <span className="status-ping-wrap">
              <span className="status-ping-ring"></span>
              <span className="status-ping-dot"></span>
            </span>
            <span className="status-text-main">Available for Work</span>
            <span className="status-sep">•</span>
            <span className="status-text-sub">Full-time / Contract</span>
          </motion.div>

          <motion.p
            className="hero-path-prefix"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="prefix-dot">.PORTFOLIO</span>
            <span style={{ color: 'var(--text-muted)' }}>/ </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <TypingEffect 
              text="AHNAF RASHEED" 
              speed={135} 
              startDelay={600} 
              onComplete={() => setNameComplete(true)} 
            />
          </motion.div>

          <SyncedTypingEffect 
            pairs={HERO_PAIRS} 
            isStarted={nameComplete} 
            startDelay={400} 
          />

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={nameComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <a
              href="https://github.com/ah-nd-naf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              id="btn-github"
            >
              <FaGithub /> View GitHub
            </a>
            <button
              type="button"
              className="btn btn-cv"
              id="btn-cv"
              onClick={onOpenCV}
              title="Preview & Download CV / Resume"
            >
              <FiFileText /> View / Download CV
            </button>
            <div className="hero-command-bar">
              <span className="hero-cli-prompt" aria-hidden="true">
                <span className="cli-chevron">&gt;_</span>
                <span className="cli-dollar">$</span>
                <span className="cli-cmd">mailto</span>
              </span>
              <a href="#contact" className="btn btn-secondary" id="btn-contact">
                <FiMail /> Get In Touch
              </a>
              <button
                type="button"
                className={`btn btn-copy-email ${copied ? 'copied' : ''}`}
                id="btn-copy-email"
                onClick={handleCopyEmail}
                title="Copy ahnaf.rasheed.zaki@gmail.com to clipboard"
                aria-label="Copy email address to clipboard"
              >
                {copied ? <FiCheck className="copy-icon check" /> : <FiCopy className="copy-icon" />}
                <span className="hero-copy-mobile-text">{copied ? 'Email Copied!' : 'Copy Email'}</span>
                <span className="hero-copy-desktop-text">
                  <span className="hero-copy-email-addr">ahnaf.rasheed.zaki@gmail.com</span>
                  <span className="hero-copy-pill">{copied ? 'Copied ✓' : 'Copy'}</span>
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right-side Image Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={nameComplete ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 15 }}
          transition={{ 
            duration: 1.1, 
            delay: 0.2, 
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', height: '100%' }}
        >
          <div style={{ position: 'relative', width: 'clamp(280px, 30vw, 400px)', height: 'clamp(320px, 35vw, 450px)' }}>
            {/* Ambient Glow behind image */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(0, 212, 245, 0.4) 0%, transparent 65%)', filter: 'blur(50px)', zIndex: 0 }}></div>
            
            {/* The Image Box */}
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              height: '100%', 
              borderRadius: '30px', 
              overflow: 'hidden', 
              border: '2px solid rgba(0, 212, 245, 0.4)', 
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255,255,255,0.1), 0 0 30px rgba(0, 212, 245, 0.15)', 
              zIndex: 1, 
              background: 'var(--bg-editor)' 
            }}>
              {/* User's Photo */}
              <img 
                src="/ahnaf-dp.png" 
                alt="Ahnaf Rasheed" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }} 
              />
              
              {/* Cyber overlay gradient (Subtle edge glow) */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(180deg, transparent 70%, rgba(0, 212, 245, 0.25) 100%)', pointerEvents: 'none', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)' }}></div>
            </div>

            {/* Floating decoration 1 */}
            <motion.div 
              className="hero-floating-badge hero-badge-dev"
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              style={{ position: 'absolute', top: '20px', right: '-20px', background: 'rgba(13, 17, 23, 0.8)', padding: '0.6rem 1.2rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--syn-green)', zIndex: 2, backdropFilter: 'blur(5px)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }}
            >
              {"<Developer />"}
            </motion.div>

            {/* Floating decoration 2 */}
            <motion.div 
              className="hero-floating-badge hero-badge-status"
              animate={{ y: [0, 10, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
              style={{ position: 'absolute', bottom: '40px', left: '-30px', background: 'rgba(13, 17, 23, 0.8)', padding: '0.6rem 1.2rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--syn-purple)', zIndex: 2, backdropFilter: 'blur(5px)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }}
            >
              {"{ status: 'Active' }"}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={nameComplete ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <span style={{ color: 'var(--syn-purple)' }}>// </span>
        <a href="#about" style={{ color: 'var(--syn-comment)' }}>scroll to explore</a>
      </motion.div>
    </section>
  );
};

export default Hero;
