import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiTerminal, FiSearch, FiFileText, FiArrowUpRight } from 'react-icons/fi';

const SECTION_IDS = ['hero', 'about', 'experience', 'projects', 'research', 'skills', 'qualification', 'contact'];

const Navbar = ({ onOpenCommandPalette, onOpenCV }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(progress);

      // Determine active section by viewport middle/top offset
      const triggerY = scrollTop + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id === 'hero' ? '' : id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <a 
        href="#"
        className="nav-logo"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setIsMobileMenuOpen(false);
        }}
      >
        <FiTerminal className="logo-icon" />
        <span className="logo-path">./</span>
        <span className="logo-name">AHNAF</span>
        <span className="logo-portfolio">/PORTFOLIO</span>
      </a>

      {/* Desktop Navigation */}
      <nav className="nav-links desktop-nav" aria-label="Primary navigation">
        <a href="#about" className={activeSection === 'about' ? 'active' : ''}>about</a>
        <a href="#experience" className={activeSection === 'experience' ? 'active' : ''}>experience</a>
        <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>projects</a>
        <a href="#research" className={activeSection === 'research' ? 'active' : ''}>research</a>
        <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>contact</a>

        {/* Command Palette Trigger */}
        <button
          type="button"
          className="nav-cmd-trigger"
          onClick={onOpenCommandPalette}
          title="Quick Search & Terminal (Ctrl+K or ~)"
          aria-label="Quick Search & Command Terminal"
        >
          <FiSearch size={13} className="nav-cmd-icon" />
          <kbd className="nav-cmd-kbd">⌘K</kbd>
        </button>

        {/* CV / Resume Action Button */}
        <button
          type="button"
          className="nav-cv-btn"
          onClick={onOpenCV}
          title="View & Download Resume / CV (PDF)"
          aria-label="View and Download CV"
        >
          <FiFileText size={13} />
          <span>CV</span>
          <FiArrowUpRight size={12} className="nav-cv-arrow" />
        </button>

        {/* GitHub Button */}
        <a
          href="https://github.com/ah-nd-naf"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-github"
        >
          GitHub →
        </a>
      </nav>

      {/* Mobile Right Action Area (Terminal quick trigger + Hamburger menu) */}
      <div className="mobile-actions-group">
        <button
          type="button"
          className="mobile-term-nav-btn"
          onClick={onOpenCommandPalette}
          title="Open Terminal / Quick Search"
          aria-label="Open Terminal / Quick Search"
        >
          <FiTerminal size={15} className="mobile-term-icon" />
          <span className="mobile-term-label">term</span>
        </button>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>about</a>
            <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>experience</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>projects</a>
            <a href="#research" className={activeSection === 'research' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>research</a>
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>skills</a>
            <a href="#qualification" className={activeSection === 'qualification' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>education</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>contact</a>
            
            <button 
              className="nav-cv-btn-mobile"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenCV) onOpenCV();
              }}
            >
              <FiFileText size={15} /> View & Download CV (PDF)
            </button>

            <button 
              className="nav-cmd-trigger-mobile"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenCommandPalette) onOpenCommandPalette();
              }}
            >
              <FiSearch size={15} /> Quick Search & Terminal
            </button>

            <a
              href="https://github.com/ah-nd-naf"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-github-mobile"
            >
              GitHub →
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Line */}
      <div
        className="nav-scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </motion.nav>
  );
};

export default Navbar;
