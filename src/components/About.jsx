import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiDownload } from 'react-icons/fi';
import GlitchText from './GlitchText';

const codeLines = [
  { num: 1, indent: 0, content: <><span className="syn-keyword">const</span> <span className="syn-fn">developer</span> <span style={{color:'var(--text-muted)'}}>= {'{'}</span></> },
  { num: 2, indent: '1.25rem', content: <><span className="syn-prop">name</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-string">"Ahnaf Rasheed"</span><span style={{color:'var(--text-muted)'}}>,</span></> },
  { num: 3, indent: '1.25rem', content: <><span className="syn-prop">role</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-purple">"Software Engineer"</span><span style={{color:'var(--text-muted)'}}>,</span></> },
  { num: 4, indent: '1.25rem', content: <><span className="syn-prop">company</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-green">"Peace Systems Limited"</span><span style={{color:'var(--text-muted)'}}>,</span></> },
  { num: 5, indent: '1.25rem', content: <><span className="syn-prop">location</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-pink">"Dhaka, Bangladesh"</span><span style={{color:'var(--text-muted)'}}>,</span></> },
  { num: 6, indent: '1.25rem', content: <><span className="syn-prop">skills</span><span style={{color:'var(--text-muted)'}}>:</span> <span style={{color:'var(--text-muted)'}}>[</span></> },
  { num: 7, indent: '2.5rem', content: <><span style={{color:'var(--text-muted)'}}>'</span><span className="syn-cyan">React</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-purple">Next.js</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-green">Node.js</span><span style={{color:'var(--text-muted)'}}>',</span></> },
  { num: 8, indent: '2.5rem', content: <><span style={{color:'var(--text-muted)'}}>'</span><span className="syn-yellow">Express</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-green">MongoDB</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-pink">Python</span><span style={{color:'var(--text-muted)'}}>',</span></> },
  { num: 9, indent: '2.5rem', content: <><span style={{color:'var(--text-muted)'}}>'</span><span className="syn-cyan">Django REST</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-yellow">FastAPI</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-purple">PostgreSQL</span><span style={{color:'var(--text-muted)'}}>',</span></> },
  { num: 10, indent: '2.5rem', content: <><span style={{color:'var(--text-muted)'}}>'</span><span className="syn-cyan">TypeScript</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-pink">REST APIs</span><span style={{color:'var(--text-muted)'}}>', '</span><span className="syn-yellow">Git</span><span style={{color:'var(--text-muted)'}}>',</span></> },
  { num: 11, indent: '1.25rem', content: <><span style={{color:'var(--text-muted)'}}>],</span></> },
  { num: 12, indent: '1.25rem', content: <><span className="syn-prop">internship</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-yellow">"Periscale AI (Completed)"</span><span style={{color:'var(--text-muted)'}}>,</span></> },
  { num: 13, indent: '1.25rem', content: <><span className="syn-prop">status</span><span style={{color:'var(--text-muted)'}}>:</span> <span className="syn-green">"Active & Engineering"</span></> },
  { num: 14, indent: 0, content: <span style={{color:'var(--text-muted)'}}>{'}'}</span> },
];

const About = ({ onOpenCV }) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          let i = 0;
          const timer = setInterval(() => {
            i++;
            setVisibleLines(i);
            if (i >= codeLines.length) clearInterval(timer);
          }, 140);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Ambient Aurora Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '350px',
          background: 'radial-gradient(ellipse at center, rgba(199, 146, 234, 0.08) 0%, rgba(0, 212, 245, 0.04) 50%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
        aria-hidden="true"
      />

      {/* Futuristic Cyber Glitch Header Watermark */}
      <div 
        className="about-watermark"
        style={{
          position: 'absolute',
          top: 'clamp(20px, 8vw, 60px)',
          left: '0',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          fontSize: 'clamp(3.5rem, 16vw, 11rem)',
          fontWeight: 900,
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          fontFamily: 'var(--font-sans)',
          zIndex: 0,
          opacity: 0.22,
          letterSpacing: 'clamp(4px, 2vw, 14px)',
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        <GlitchText text="ABOUT ME" as="div" />
      </div>

      <div className="container about-container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 1, paddingTop: 'clamp(110px, 20vw, 215px)' }}>

        {/* 2-Column Content Layout (Shifted downwards below the glitch header) */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr', 
            gap: '4rem', 
            margin: '0 auto',
            alignItems: 'center'
          }}
          className="about-unique-layout"
        >
          {/* LEFT: Premium Typography Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ paddingRight: '2rem' }}
          >
            <h2 style={{ 
              fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', 
              fontWeight: 800, 
              lineHeight: 1.12, 
              marginBottom: '1.75rem',
              letterSpacing: '-1px',
              color: 'var(--text-main)'
            }}>
              I build <span className="text-gradient">digital experiences</span> that live on the web.
            </h2>
            
            <div style={{ 
              fontSize: '1.15rem', 
              lineHeight: 1.8, 
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-sans)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              <p>
                Hello! I'm <strong style={{ color: 'var(--text-main)' }}>Ahnaf Rasheed</strong>. 
                I specialize in turning complex, ambitious ideas into clean, scalable, and visually striking applications. 
              </p>
              <p>
                My expertise spans the entire pipeline. I craft intuitive user interfaces with <span className="syn-cyan" style={{ fontWeight: 600 }}>React</span>, <span className="syn-purple" style={{ fontWeight: 600 }}>Next.js</span>, <span className="syn-cyan" style={{ fontWeight: 600 }}>TypeScript</span>, and <span className="syn-cyan" style={{ fontWeight: 600 }}>Tailwind</span>, while architecting scalable backends using <span className="syn-green" style={{ fontWeight: 600 }}>Node.js</span>, <span className="syn-pink" style={{ fontWeight: 600 }}>Python</span>, <span className="syn-yellow" style={{ fontWeight: 600 }}>Django REST</span>, and <span className="syn-yellow" style={{ fontWeight: 600 }}>FastAPI</span>, backed by <span className="syn-purple" style={{ fontWeight: 600 }}>PostgreSQL</span> and <span className="syn-green" style={{ fontWeight: 600 }}>MongoDB</span>.
              </p>
              <div
                style={{
                  position: 'relative',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(0, 212, 245, 0.05) 0%, rgba(199, 146, 234, 0.05) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                  borderLeft: '3px solid var(--syn-cyan)',
                  boxShadow: '0 8px 24px -12px rgba(0, 212, 245, 0.15)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--syn-purple)',
                    letterSpacing: '0.5px',
                    marginBottom: '0.35rem',
                    opacity: 0.9,
                  }}
                >
                  // core philosophy
                </span>
                <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                  Great software happens when{' '}
                  <span className="syn-cyan" style={{ fontWeight: 600 }}>relentless engineering</span>{' '}
                  meets{' '}
                  <span className="syn-purple" style={{ fontWeight: 600 }}>uncompromising design</span>.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a
                href="https://github.com/ah-nd-naf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.8rem 2rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--bg)',
                  background: 'var(--name-grad)',
                  backgroundSize: '200% auto',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 30px rgba(0, 212, 245, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundPosition = 'right center';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(199, 146, 234, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundPosition = 'left center';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 212, 245, 0.2)';
                }}
              >
                Explore My Code <span>→</span>
              </a>

              <button
                type="button"
                className="about-cv-btn"
                onClick={onOpenCV}
                title="View & Download Curriculum Vitae (PDF)"
              >
                <FiFileText size={15} />
                <span>View CV / Resume</span>
                <FiDownload size={13} style={{ opacity: 0.8 }} />
              </button>
            </div>
          </motion.div>

          {/* RIGHT: Professional Floating IDE Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            style={{ perspective: '1000px' }}
          >
            <div className="premium-code-block">
              <div className="premium-code-glow"></div>
              
              <div className="premium-code-header">
                <div className="premium-mac-buttons">
                  <div className="premium-mac-btn mac-close"></div>
                  <div className="premium-mac-btn mac-min"></div>
                  <div className="premium-mac-btn mac-max"></div>
                </div>
                <div className="premium-code-title">developer.config.js</div>
                <div style={{ width: '44px' }}></div> {/* Spacer to center title */}
              </div>

              <div className="premium-code-content">
                <div style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: 'clamp(0.88rem, 1.35vw, 1.05rem)', 
                  lineHeight: 1.85,
                }}>
                  {codeLines.map((line, index) => (
                    <div
                      key={line.num}
                      style={{
                        display: 'flex',
                        gap: '1.25rem',
                        opacity: index < visibleLines ? 1 : 0,
                        transform: index < visibleLines ? 'translateY(0)' : 'translateY(10px)',
                        transition: 'opacity 0.3s ease, transform 0.3s ease',
                      }}
                    >
                      <span style={{ color: 'rgba(255,255,255,0.2)', userSelect: 'none', minWidth: '2ch', textAlign: 'right', flexShrink: 0 }}>
                        {line.num}
                      </span>
                      <span style={{ flex: 1, minWidth: 0, paddingLeft: line.indent || 0 }}>{line.content}</span>
                    </div>
                  ))}
                  {visibleLines < codeLines.length && (
                    <div style={{ display: 'flex', gap: '1.25rem' }}>
                      <span style={{ color: 'rgba(255,255,255,0.2)', userSelect: 'none', minWidth: '2ch', textAlign: 'right', flexShrink: 0 }}>
                        {visibleLines + 1}
                      </span>
                      <span style={{ flex: 1 }}>
                        <span className="cursor-blink" style={{ color: 'var(--syn-cyan)' }}>_</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Quick Highlights / Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="about-highlights-grid"
        >
          {[
            { value: 'Software Engineer', label: '@ Peace Systems Ltd', color: '#2ed573' },
            { value: '11+', label: 'Full-Stack Projects', color: 'var(--syn-cyan)' },
            { value: 'IEEE', label: 'Published Researcher', color: 'var(--syn-purple)' },
            { value: 'B.Sc. CSE', label: 'BRAC University', color: 'var(--syn-yellow)' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="about-highlight-card"
              style={{ borderColor: `color-mix(in srgb, ${item.color} 22%, transparent)` }}
            >
              <span className="about-highlight-val" style={{ color: item.color }}>
                {item.value}
              </span>
              <span className="about-highlight-label">{item.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
