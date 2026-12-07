import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';
import { 
  FaGithub, 
  FaReact, 
  FaNodeJs, 
  FaJsSquare, 
  FaServer, 
  FaPython, 
  FaHtml5, 
  FaBrain, 
  FaHeartbeat, 
  FaCss3Alt 
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiTypescript, 
  SiPostgresql, 
  SiTailwindcss, 
  SiFastapi, 
  SiPrisma, 
  SiMongodb, 
  SiExpress, 
  SiVite, 
  SiFramer 
} from 'react-icons/si';
import { 
  FiExternalLink, 
  FiChevronLeft, 
  FiChevronRight, 
  FiGrid, 
  FiLayers, 
  FiFolder, 
  FiFileText,
  FiCpu,
  FiEye,
  FiCode,
  FiX,
  FiFilter
} from 'react-icons/fi';

const SLIDE_DURATION = 6000;

// Developer Tech Stack Icons
const PROJECT_TECH_ICONS = {
  'Next.js': <SiNextdotjs size={11} className="project-tech-icon" />,
  'TypeScript': <SiTypescript size={11} className="project-tech-icon" />,
  'JavaScript': <FaJsSquare size={11} className="project-tech-icon" />,
  'Python': <FaPython size={11} className="project-tech-icon" />,
  'FastAPI': <SiFastapi size={11} className="project-tech-icon" />,
  'Prisma': <SiPrisma size={11} className="project-tech-icon" />,
  'Groq API': <FiCpu size={11} className="project-tech-icon" />,
  'Tailwind CSS': <SiTailwindcss size={11} className="project-tech-icon" />,
  'PostgreSQL': <SiPostgresql size={11} className="project-tech-icon" />,
  'Framer Motion': <SiFramer size={11} className="project-tech-icon" />,
  'REST APIs': <FaServer size={10} className="project-tech-icon" />,
  'Custom APIs': <FaServer size={10} className="project-tech-icon" />,
  'Meta CAPI': <FaServer size={10} className="project-tech-icon" />,
  'TikTok CAPI': <FaServer size={10} className="project-tech-icon" />,
  'GA4 Server': <FaServer size={10} className="project-tech-icon" />,
  'Deep Learning': <FaBrain size={11} className="project-tech-icon" />,
  'Computer Vision': <FiEye size={11} className="project-tech-icon" />,
  'CNN': <FiCpu size={11} className="project-tech-icon" />,
  'Medical AI': <FaHeartbeat size={11} className="project-tech-icon" />,
  'React': <FaReact size={11} className="project-tech-icon" />,
  'Vite': <SiVite size={11} className="project-tech-icon" />,
  'Node.js': <FaNodeJs size={11} className="project-tech-icon" />,
  'Express': <SiExpress size={11} className="project-tech-icon" />,
  'MongoDB': <SiMongodb size={11} className="project-tech-icon" />,
  'HTML': <FaHtml5 size={11} className="project-tech-icon" />,
  'HTML5': <FaHtml5 size={11} className="project-tech-icon" />,
  'CSS': <FaCss3Alt size={11} className="project-tech-icon" />,
  'CSS3': <FaCss3Alt size={11} className="project-tech-icon" />,
  'HTML/CSS': <FaHtml5 size={11} className="project-tech-icon" />,
  'AI / ML': <FaBrain size={11} className="project-tech-icon" />
};

export const projects = [
  {
    name: 'AI-Resume-Analyzer',
    label: 'AI Resume Analyzer',
    description: 'An AI-powered SaaS platform that evaluates resumes against Applicant Tracking Systems (ATS) and job descriptions. Features real-time ATS scoring, keyword gap analysis, AI bullet point rewrites, Groq Vision OCR, and downloadable PDF reports.',
    tech: ['Next.js', 'FastAPI', 'Python', 'Prisma', 'Groq API', 'Tailwind CSS'],
    categories: ['Full-Stack', 'AI / ML', 'Backend'],
    github: 'https://github.com/ah-nd-naf/AI-Resume-Analyzer',
    live: 'https://ai-resume-analyzer-onj7-five.vercel.app',
    accent: '#6366f1',
    caseStudy: {
      problem: 'Job seekers struggle to know why resumes fail Applicant Tracking Systems (ATS) and rarely receive actionable keyword or phrasing fixes tailored to a job description.',
      architecture: 'Decoupled Next.js frontend communicating with a Python FastAPI service, Prisma ORM, and Groq Vision OCR for multi-format resume parsing and LLM-assisted scoring.',
      impact: [
        'Real-time ATS match score & missing keyword gap analysis',
        'AI-powered bullet point rewrites with downloadable PDF audit reports',
        'High-accuracy text extraction from scanned/complex resume layouts via Groq Vision OCR'
      ]
    }
  },
  {
    name: 'Periscale-Ecommerce',
    label: 'Periscale E-Commerce Engine',
    description: 'Production multi-channel e-commerce storefront & merchant platform featuring 60-second product catalogs, 1-click sync across Daraz, Shopify, Facebook & Instagram, built-in AI fraud prevention, bilingual EN/BN localization, and seamless checkout flows.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Framer Motion', 'REST APIs'],
    categories: ['Full-Stack', 'Frontend', 'Backend'],
    github: '#',
    live: '#',
    accent: '#ff4d00',
    isCommercial: true,
    caseStudy: {
      problem: 'Social-commerce merchants spend hours manually configuring storefronts, syncing inventory across marketplaces, and filtering fraudulent COD orders.',
      architecture: 'Multi-tenant Next.js & TypeScript storefront engine backed by PostgreSQL relational schemas and unified REST sync pipelines for Daraz, Shopify, Facebook, and Instagram.',
      impact: [
        '60-second instant product catalog generation with bilingual EN/BN localization',
        '1-click cross-channel inventory & order synchronization',
        'Built-in AI fraud risk scoring to flag high-risk COD orders before dispatch'
      ]
    }
  },
  {
    name: 'Periscale-Analytics',
    label: 'Periscale Server CAPI & Analytics Hub',
    description: 'Enterprise first-party Server-Side Conversions API (CAPI) and behavioral analytics platform. Recovers 100% of ad signals lost to iOS 14+ and ad blockers with guaranteed 8.5+ Meta EMQ, real-time 0.018s latency signal stream, interactive signal injector, heatmaps, and session replays.',
    tech: ['Next.js', 'TypeScript', 'Meta CAPI', 'TikTok CAPI', 'GA4 Server', 'PostgreSQL'],
    categories: ['Full-Stack', 'Backend', 'Frontend'],
    github: '#',
    live: '#',
    accent: '#06b6d4',
    isCommercial: true,
    caseStudy: {
      problem: 'Browser-side tracking pixels lose significant conversion events due to iOS 14+ ATT restrictions and ad blockers, degrading ad attribution and ROAS.',
      architecture: 'First-party Server-Side Conversions API (CAPI) relay in Next.js & TypeScript with PostgreSQL event persistence, dispatching deduplicated payloads to Meta CAPI, TikTok CAPI, and GA4 Server.',
      impact: [
        'Recovers 100% of ad conversion signals with 8.5+ Meta Event Match Quality (EMQ)',
        'Sub-20ms (0.018s) real-time signal telemetry stream & interactive payload injector',
        'Integrated behavioral heatmaps and session replay diagnostics'
      ]
    }
  },
  {
    name: '3C-Net-Research',
    label: '3C-Net: Cervical Cancer AI Classifier',
    description: 'A lightweight deep learning architecture formulated for automated cervical cytology classification (Normal, Precancerous, Cancerous) from Liquid-Based Pap Smear images. Published & indexed in IEEE Xplore (BECITHCON 2025).',
    tech: ['Python', 'Deep Learning', 'Computer Vision', 'CNN', 'Medical AI'],
    categories: ['AI / ML'],
    github: '#',
    live: 'https://ieeexplore.ieee.org/document/11504298',
    isPaper: true,
    accent: '#00d4f5',
    caseStudy: {
      problem: 'Manual cervical Pap smear cytology screening is labor-intensive and prone to inter-observer variability, while heavy CNNs are costly to deploy in clinical settings.',
      architecture: 'Custom lightweight Convolutional Neural Network (3C-Net) trained on Liquid-Based Cytology (LBC) Pap smear datasets for 3-class classification (Normal, Precancerous, Cancerous).',
      impact: [
        'Peer-reviewed and published in IEEE Xplore (BECITHCON 2025)',
        'Lightweight architecture designed for fast inference without sacrificing diagnostic accuracy',
        'Reproducible medical AI pipeline for automated early-stage screening assistance'
      ]
    }
  },
  {
    name: 'Aurae-Ecommerce',
    label: 'Aurae E-Commerce',
    description: 'A full-stack luxury fashion e-commerce platform with OTP-based JWT authentication, SSLCommerz payment integration, verified purchaser reviews, admin inventory panel, and a minimalist high-contrast storefront UI.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    categories: ['Full-Stack', 'Frontend', 'Backend'],
    github: 'https://github.com/ah-nd-naf/Aurae-Ecommerce',
    live: 'https://aurae-ecommerce.vercel.app',
    accent: '#f0a500',
    caseStudy: {
      problem: 'Full-stack e-commerce builds often lack verified-buyer review integrity, localized payment gateways, and cohesive role-based inventory controls.',
      architecture: 'React + Vite + Tailwind storefront paired with Node.js/Express REST APIs, Prisma ORM, PostgreSQL, OTP-verified JWT auth, and SSLCommerz payment gateway.',
      impact: [
        'End-to-end checkout flow with live SSLCommerz sandbox/payment integration',
        'OTP-based JWT authentication and verified-purchaser-only review gating',
        'Full admin inventory management panel with real-time stock updates'
      ]
    }
  },
  {
    name: 'social-media-app',
    label: 'Social Media App',
    description: 'Full-stack social networking app allowing users to securely sign up, share thoughts instantly, interact with live likes and nested comments, and personalize their profiles with avatars.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full-Stack', 'Frontend', 'Backend'],
    github: 'https://github.com/ah-nd-naf/social-media-app',
    live: 'https://social-media-app-amber-eight-47.vercel.app',
    accent: '#00d4f5',
    caseStudy: {
      problem: 'Building a responsive social feed requires handling authenticated user sessions, optimistic UI updates for likes/comments, and nested comment threads cleanly.',
      architecture: 'MERN full-stack architecture with React SPA frontend, Express/Node.js REST APIs, JWT auth middleware, and MongoDB document schemas for posts, nested comments, and user profiles.',
      impact: [
        'Instant post publishing, live likes, and nested comment interactions',
        'Secure user authentication with customizable profile avatars',
        'Clean RESTful state synchronization deployed live on Vercel'
      ]
    }
  },
  {
    name: 'Authentication-System',
    label: 'Authentication System',
    description: 'A professional MERN stack authentication boilerplate featuring JWT, protected routes, real-time activity logging, and a premium glassmorphism dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full-Stack', 'Backend'],
    github: 'https://github.com/ah-nd-naf/Authentication-System',
    live: 'https://authentication-system-six-teal.vercel.app',
    accent: '#c792ea',
  },
  {
    name: 'mern-project',
    label: 'Pet Rescue Platform',
    description: 'A comprehensive Pet Rescue, Adoption & Care Platform built with the MERN stack (MongoDB, Express, React, Node.js). Features dynamic animal profiles, adoption application workflows, shelter management, and comprehensive RESTful CRUD APIs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full-Stack', 'Frontend', 'Backend'],
    github: 'https://github.com/ah-nd-naf/mern-project/tree/main/mern-project-main',
    live: '#',
    accent: '#4ec9b0',
  },
  {
    name: 'PetSite',
    label: 'PetSite',
    description: 'Responsive pet adoption website featuring a gallery, adoption process guide, live application form, and family testimonials — deployed on Vercel.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Frontend'],
    github: 'https://github.com/ah-nd-naf/PetSite',
    live: 'https://pet-site-pi.vercel.app/',
    accent: '#f8c555',
  },
  {
    name: 'Aesthetic-Restaurant',
    label: 'Aesthetic Restaurant',
    description: 'Full-stack culinary showcase and dining reservation platform with a luxury dark aesthetic. Integrated with Python backend services for table booking workflows, dynamic gastronomy menus, and interactive customer inquiries.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
    categories: ['Full-Stack', 'Frontend', 'Backend'],
    github: 'https://github.com/ah-nd-naf/Aesthetic-Restaurant',
    live: '#',
    accent: '#f92aad',
  },
  {
    name: 'Student-Management-System',
    label: 'Student Management System',
    description: 'Full-stack academic enterprise portal (ERP) built for students, faculty, and administrators. Features responsive management dashboards, attendance tracking, semester GPA analytics, and role-based JWT authentication.',
    tech: ['JavaScript', 'HTML/CSS', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full-Stack', 'Backend'],
    github: 'https://github.com/ah-nd-naf/STD_MS',
    live: '#',
    accent: '#b5cea8',
  },
];

const CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Frontend', 'Backend'];

const TECH_FILTERS = [
  { label: 'All Tech', value: 'All' },
  { label: 'Next.js', value: 'Next.js' },
  { label: 'React', value: 'React' },
  { label: 'Python', value: 'Python' },
  { label: 'FastAPI', value: 'FastAPI' },
  { label: 'TypeScript', value: 'TypeScript' },
  { label: 'Node.js', value: 'Node.js' },
  { label: 'PostgreSQL', value: 'PostgreSQL' },
  { label: 'MongoDB', value: 'MongoDB' },
  { label: 'AI / ML', value: 'AI / ML' },
  { label: 'Tailwind CSS', value: 'Tailwind CSS' },
];

const matchesTech = (project, techFilter) => {
  if (!techFilter || techFilter === 'All') return true;
  if (techFilter === 'AI / ML' || techFilter === 'AI / Deep Learning') {
    const aiKeywords = ['deep learning', 'computer vision', 'cnn', 'medical ai', 'groq api', 'ai / ml'];
    return (
      project.categories?.includes('AI / ML') ||
      project.tech.some(t => aiKeywords.includes(t.toLowerCase()))
    );
  }
  return project.tech.some(t => t.toLowerCase() === techFilter.toLowerCase());
};

const matchesCategory = (project, categoryFilter) => {
  if (!categoryFilter || categoryFilter === 'All') return true;
  return project.categories?.includes(categoryFilter);
};

const Projects = () => {
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);
  const techScrollRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const handleTechWheel = (e) => {
    if (techScrollRef.current && e.deltaY !== 0) {
      if (techScrollRef.current.scrollWidth > techScrollRef.current.clientWidth) {
        techScrollRef.current.scrollLeft += e.deltaY * 0.9;
      }
    }
  };

  const handleMouseDown = (e) => {
    if (!techScrollRef.current) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - techScrollRef.current.offsetLeft;
    scrollLeftRef.current = techScrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !techScrollRef.current) return;
    const x = e.pageX - techScrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    techScrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Filter projects by both Category and Tech Stack
  const filteredProjects = useMemo(() => {
    return projects.filter(p => matchesCategory(p, selectedCategory) && matchesTech(p, selectedTech));
  }, [selectedCategory, selectedTech]);

  // Projects matching only the category (used for tech chip counts in active category)
  const categoryMatchedProjects = useMemo(() => {
    return projects.filter(p => matchesCategory(p, selectedCategory));
  }, [selectedCategory]);

  const isCustomTechSelected = useMemo(() => {
    if (selectedTech === 'All') return false;
    return !TECH_FILTERS.some(tf => tf.value.toLowerCase() === selectedTech.toLowerCase());
  }, [selectedTech]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  const handleTechChange = (tech) => {
    const newTech = selectedTech.toLowerCase() === tech.toLowerCase() ? 'All' : tech;
    setSelectedTech(newTech);
    setCurrentIndex(0);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  const goTo = (idx, dir) => {
    setDirection(dir);
    setCurrentIndex(idx);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  const goNext = () => {
    if (filteredProjects.length <= 1) return;
    goTo((currentIndex + 1) % filteredProjects.length, 1);
  };

  const goPrev = () => {
    if (filteredProjects.length <= 1) return;
    goTo((currentIndex - 1 + filteredProjects.length) % filteredProjects.length, -1);
  };

  // Close Case Study modal on Escape & lock scroll
  useEffect(() => {
    if (!caseStudyProject) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setCaseStudyProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [caseStudyProject]);

  // Auto-slide timer for Carousel mode
  useEffect(() => {
    if (viewMode !== 'carousel' || isHovered || caseStudyProject || filteredProjects.length <= 1) return;
    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
      setProgress(0);
      startTimeRef.current = Date.now();
    }, SLIDE_DURATION);

    return () => clearInterval(intervalRef.current);
  }, [viewMode, isHovered, caseStudyProject, currentIndex, filteredProjects.length]);

  // Progress bar animation
  useEffect(() => {
    if (viewMode !== 'carousel' || isHovered || caseStudyProject || filteredProjects.length <= 1) return;
    startTimeRef.current = Date.now();

    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setProgress(Math.min((elapsed / SLIDE_DURATION) * 100, 100));
    }, 30);

    return () => clearInterval(progressRef.current);
  }, [viewMode, isHovered, caseStudyProject, currentIndex, filteredProjects.length]);

  // Keep index within bounds if filtered list shrinks
  useEffect(() => {
    if (currentIndex >= filteredProjects.length) {
      setCurrentIndex(0);
      setProgress(0);
    }
  }, [filteredProjects.length, currentIndex]);

  const activeProject = filteredProjects[currentIndex] || filteredProjects[0];

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0, scale: 0.94, filter: 'blur(6px)' }),
    center: { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: (dir) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0, scale: 0.94, filter: 'blur(6px)' }),
  };

  return (
    <section id="projects" className="projects-section">

      {/* Atmospheric Ambient Glow */}
      <div className="projects-ambient-glow" aria-hidden="true" />

      <div className="container" style={{ maxWidth: '1240px', position: 'relative', zIndex: 1 }}>

        {/* Section Header (Centered, Minimalist, High-End) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="projects-header-wrapper"
        >
          <div className="projects-badge-pill">
            <span className="projects-badge-dot" />
            <span className="projects-badge-label">PORTFOLIO WORK</span>
          </div>
          <h2 className="projects-heading">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="projects-subheading">
            A showcase of full-stack web applications, AI tools, and production-grade architectures built with modern engineering standards.
          </p>
        </motion.div>

        {/* Floating Glassmorphic Pill Dock Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="projects-toolbar-wrapper"
        >
          {/* Category Filter Chips */}
          <div className="projects-filter-chips" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const count = cat === 'All' ? projects.length : projects.filter(p => p.categories?.includes(cat)).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`projects-chip-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  <span className="chip-text">{cat}</span>
                  <span className="chip-count-badge">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-toolbar-divider" />

          {/* View Mode Switcher */}
          <div className="projects-view-toggle-group" role="group" aria-label="Projects view mode">
            <button
              type="button"
              className={`projects-toggle-btn ${viewMode === 'carousel' ? 'active' : ''}`}
              onClick={() => setViewMode('carousel')}
              title="Interactive Carousel View"
              aria-label="Interactive Carousel View"
            >
              <FiLayers size={14} />
              <span>Slider</span>
            </button>
            <button
              type="button"
              className={`projects-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid Matrix View"
              aria-label="Grid Matrix View"
            >
              <FiGrid size={14} />
              <span>Grid ({filteredProjects.length})</span>
            </button>
          </div>
        </motion.div>

        {/* Secondary Tech Stack Filter Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="projects-tech-bar-container"
        >
          <div className="projects-tech-bar-inner">
            <div className="projects-tech-bar-header">
              <div className="projects-tech-bar-label">
                <FiCode size={13} className="tech-bar-label-icon" />
                <span className="tech-bar-label-text">TECH STACK:</span>
              </div>

              {selectedTech !== 'All' && (
                <button
                  type="button"
                  className="projects-tech-reset-btn"
                  onClick={() => setSelectedTech('All')}
                  title="Reset tech filter"
                  aria-label="Reset tech filter"
                >
                  <FiX size={12} />
                  <span>Clear Filter</span>
                </button>
              )}
            </div>

            <div
              ref={techScrollRef}
              className="projects-tech-chips-scroll"
              role="tablist"
              aria-label="Filter projects by tech stack"
              onWheel={handleTechWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {TECH_FILTERS.map((tf) => {
                const isActive = selectedTech.toLowerCase() === tf.value.toLowerCase();
                const count = tf.value === 'All' 
                  ? categoryMatchedProjects.length 
                  : categoryMatchedProjects.filter(p => matchesTech(p, tf.value)).length;
                const totalCount = tf.value === 'All'
                  ? projects.length
                  : projects.filter(p => matchesTech(p, tf.value)).length;
                const isDimmed = count === 0 && !isActive;

                return (
                  <button
                    key={tf.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`projects-tech-filter-chip ${isActive ? 'active' : ''} ${isDimmed ? 'dimmed' : ''}`}
                    onClick={() => {
                      if (count === 0 && selectedCategory !== 'All') {
                        setSelectedCategory('All');
                      }
                      handleTechChange(tf.value);
                    }}
                    title={count === 0 && selectedCategory !== 'All' ? `${tf.label} (${totalCount} in All — click to view)` : `Filter by ${tf.label}`}
                  >
                    {PROJECT_TECH_ICONS[tf.label] || (tf.value === 'AI / ML' ? <FaBrain size={11} className="project-tech-icon" /> : null)}
                    <span className="tech-chip-text">{tf.label}</span>
                    <span className="tech-chip-count">{count === 0 && selectedCategory !== 'All' ? totalCount : count}</span>
                  </button>
                );
              })}

              {isCustomTechSelected && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  className="projects-tech-filter-chip active custom-chip"
                  onClick={() => setSelectedTech('All')}
                  title={`Filtered by ${selectedTech}. Click to clear.`}
                >
                  {PROJECT_TECH_ICONS[selectedTech] || <FiCode size={11} className="project-tech-icon" />}
                  <span className="tech-chip-text">{selectedTech}</span>
                  <span className="tech-chip-count">{filteredProjects.length}</span>
                  <FiX size={12} className="tech-chip-clear-icon" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Dynamic Content Area: Carousel vs Grid */}
        {filteredProjects.length === 0 ? (
          <div className="projects-empty-state">
            <div className="projects-empty-icon-wrap">
              <FiFilter size={30} style={{ color: 'var(--syn-cyan)', opacity: 0.8 }} />
            </div>
            <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.95rem', margin: '0.75rem 0 1.25rem' }}>
              No projects found matching
              {selectedCategory !== 'All' && <> category <strong style={{ color: 'var(--syn-cyan)' }}>"{selectedCategory}"</strong></>}
              {selectedCategory !== 'All' && selectedTech !== 'All' && ' + '}
              {selectedTech !== 'All' && <> tech <strong style={{ color: 'var(--syn-purple, #c792ea)' }}>"{selectedTech}"</strong></>}.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {selectedTech !== 'All' && selectedCategory !== 'All' && (
                <button
                  type="button"
                  className="projects-btn projects-btn-solid"
                  onClick={() => handleCategoryChange('All')}
                  style={{ '--accent': 'var(--syn-cyan)' }}
                >
                  View all "{selectedTech}" projects
                </button>
              )}
              <button
                type="button"
                className="projects-btn projects-btn-outline"
                onClick={() => {
                  handleCategoryChange('All');
                  handleTechChange('All');
                }}
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : viewMode === 'carousel' ? (
          /* ===================================================
             CAROUSEL SLIDER VIEW (REFINED)
             =================================================== */
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="projects-slider-wrapper"
            >
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={activeProject.name + currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="projects-card"
                  style={{ '--accent': activeProject.accent }}
                >
                  {/* Image Panel */}
                  <div className="projects-card-image-panel">
                    <div className="projects-card-image-overlay" />
                    <img
                      src={`/${activeProject.name}.png`}
                      alt={activeProject.label}
                      className="projects-card-img"
                      onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.png'; }}
                    />
                    {/* Project number badge */}
                    <div className="projects-card-number">
                      <span className="card-num-prefix">PROJECT</span>
                      <span className="card-num-val">
                        {String(currentIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="card-num-total">
                        / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                    </div>
                    {/* Live badge */}
                    {activeProject.isPaper ? (
                      <div className="projects-live-badge" style={{ background: 'rgba(0, 212, 245, 0.2)', borderColor: 'var(--syn-cyan)' }}>
                        <span className="projects-live-dot" style={{ background: 'var(--syn-cyan)', boxShadow: '0 0 8px var(--syn-cyan)' }} />
                        <span style={{ color: 'var(--syn-cyan)' }}>IEEE PAPER</span>
                      </div>
                    ) : activeProject.isCommercial ? (
                      <div className="projects-live-badge" style={{ background: `${activeProject.accent}22`, borderColor: activeProject.accent }}>
                        <span className="projects-live-dot" style={{ background: activeProject.accent, boxShadow: `0 0 8px ${activeProject.accent}` }} />
                        <span style={{ color: activeProject.accent, fontWeight: 700 }}>PRODUCTION SAAS</span>
                      </div>
                    ) : activeProject.live !== '#' ? (
                      <div className="projects-live-badge">
                        <span className="projects-live-dot" />
                        <span>LIVE</span>
                      </div>
                    ) : (
                      <div className="projects-live-badge" style={{ background: 'rgba(248, 197, 85, 0.12)', borderColor: 'rgba(248, 197, 85, 0.35)' }}>
                        <span className="projects-live-dot" style={{ background: 'var(--syn-yellow)', boxShadow: '0 0 8px var(--syn-yellow)' }} />
                        <span style={{ color: 'var(--syn-yellow)', fontWeight: 600 }}>SOURCE REPO</span>
                      </div>
                    )}
                  </div>

                  {/* Content Panel */}
                  <div className="projects-card-content">
                    {/* Breadcrumb Tag */}
                    <div className="projects-card-category-tag">
                      <span className="tag-accent-line" />
                      <span className="tag-category-name">{activeProject.categories?.[0] || 'Full-Stack'}</span>
                    </div>

                    <h3 className="projects-card-title">
                      {activeProject.label}
                    </h3>

                    <p className="projects-card-description">
                      {activeProject.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="projects-card-tech-list">
                      {activeProject.tech.map((t) => {
                        const isPillActive = selectedTech.toLowerCase() === t.toLowerCase() || (selectedTech === 'AI / ML' && ['groq api', 'deep learning', 'computer vision', 'cnn', 'medical ai'].includes(t.toLowerCase()));
                        return (
                          <button
                            key={t}
                            type="button"
                            className={`projects-tech-pill projects-tech-pill-btn ${isPillActive ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTechChange(t);
                            }}
                            title={`Filter projects by ${t}`}
                            aria-label={`Filter projects by ${t}`}
                          >
                            {PROJECT_TECH_ICONS[t] || <FiCode size={11} className="project-tech-icon" />}
                            <span>{t}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Action Buttons */}
                    <div className="projects-card-actions">
                      {activeProject.isPaper ? (
                        <>
                          <a 
                            href={activeProject.live} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="projects-btn projects-btn-solid"
                            style={{ background: 'var(--name-grad)', color: '#0d1117', fontWeight: 600 }}
                          >
                            <FiExternalLink size={15} /> Read on IEEE Xplore ↗
                          </a>
                          <a 
                            href="#research" 
                            className="projects-btn projects-btn-outline"
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            <FiFileText size={15} /> Paper Details
                          </a>
                        </>
                      ) : activeProject.isCommercial ? (
                        <>
                          <a 
                            href="#experience" 
                            className="projects-btn projects-btn-solid"
                            style={{ background: activeProject.accent, color: '#ffffff', fontWeight: 700, boxShadow: `0 0 16px ${activeProject.accent}40` }}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            <FiLayers size={15} /> View Internship Role ↗
                          </a>
                        </>
                      ) : (
                        <>
                          {activeProject.live !== '#' ? (
                            <>
                              {activeProject.github !== '#' && (
                                <a 
                                  href={activeProject.github} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="projects-btn projects-btn-outline"
                                >
                                  <FaGithub size={15} /> Source Code
                                </a>
                              )}
                              <a 
                                href={activeProject.live} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="projects-btn projects-btn-solid"
                              >
                                <FiExternalLink size={15} /> Live Demo
                              </a>
                            </>
                          ) : (
                            <>
                              <a 
                                href={activeProject.github} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="projects-btn projects-btn-solid"
                                style={{ background: 'var(--syn-cyan)', color: '#0d1117', fontWeight: 600 }}
                              >
                                <FaGithub size={15} /> Explore Repository ↗
                              </a>
                              <span 
                                className="projects-btn-pending"
                                title="Full-stack application codebase available in GitHub repository; cloud deployment in progress"
                              >
                                <span className="projects-pending-dot" />
                                <span>Demo Soon</span>
                              </span>
                            </>
                          )}
                        </>
                      )}
                      {activeProject.caseStudy && (
                        <button
                          type="button"
                          className="projects-btn projects-btn-case-study"
                          onClick={() => setCaseStudyProject(activeProject)}
                          title="View Architecture & Case Study"
                        >
                          <FiCpu size={15} /> Case Study
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Controls Row */}
            <div className="projects-controls">
              {/* Dot Nav */}
              <div className="projects-dots">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.name + idx}
                    className={`projects-dot ${idx === currentIndex ? 'active' : ''}`}
                    style={{ '--accent': p.accent }}
                    onClick={() => goTo(idx, idx > currentIndex ? 1 : -1)}
                    aria-label={`Go to ${p.label}`}
                  />
                ))}
              </div>

              {/* Arrow Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  className="projects-arrow-btn"
                  onClick={goPrev}
                  aria-label="Previous Project"
                  disabled={filteredProjects.length <= 1}
                  style={{ opacity: filteredProjects.length <= 1 ? 0.4 : 1, cursor: filteredProjects.length <= 1 ? 'not-allowed' : 'pointer' }}
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  className="projects-arrow-btn"
                  onClick={goNext}
                  aria-label="Next Project"
                  disabled={filteredProjects.length <= 1}
                  style={{ opacity: filteredProjects.length <= 1 ? 0.4 : 1, cursor: filteredProjects.length <= 1 ? 'not-allowed' : 'pointer' }}
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            {filteredProjects.length > 1 && (
              <div className="projects-progress-track">
                <motion.div
                  className="projects-progress-bar"
                  style={{
                    width: `${progress}%`,
                    background: activeProject.accent,
                    boxShadow: `0 0 12px ${activeProject.accent}80`,
                  }}
                />
              </div>
            )}
          </>
        ) : (
          /* ===================================================
             GRID MATRIX VIEW (LUXURY ARCHITECTURAL CARDS)
             =================================================== */
          <motion.div
            layout
            className="projects-grid-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  layout
                  key={proj.name}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="projects-grid-card"
                  style={{ '--accent': proj.accent }}
                >
                  {/* Subtle Top Glow Accent */}
                  <div className="projects-grid-card-glow" />

                  {/* Luxury Top Header Bar */}
                  <div className="projects-grid-header">
                    <div className="projects-grid-category-chip">
                      <span className="grid-cat-dot" style={{ background: proj.accent, boxShadow: `0 0 8px ${proj.accent}` }} />
                      <span className="grid-cat-name">{proj.categories?.[0] || 'Full-Stack'}</span>
                    </div>
                    {proj.isCommercial ? (
                      <span className="projects-grid-num-badge" style={{ color: proj.accent, borderColor: `${proj.accent}40`, fontWeight: 700 }}>
                        SAAS
                      </span>
                    ) : (
                      <span className="projects-grid-num-badge">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* Image Showcase with Cinematic Zoom & Gradient Fade */}
                  <div className="projects-grid-image-wrapper">
                    <img
                      src={`/${proj.name}.png`}
                      alt={proj.label}
                      className="projects-grid-img"
                      onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.png'; }}
                    />
                    <div className="projects-grid-image-overlay" />
                    {proj.isPaper ? (
                      <div className="projects-grid-live-badge" style={{ background: 'rgba(0, 212, 245, 0.2)', borderColor: 'var(--syn-cyan)' }}>
                        <span className="projects-grid-live-dot" style={{ background: 'var(--syn-cyan)', boxShadow: '0 0 8px var(--syn-cyan)' }} />
                        <span style={{ color: 'var(--syn-cyan)' }}>IEEE PAPER</span>
                      </div>
                    ) : proj.isCommercial ? (
                      <div className="projects-grid-live-badge" style={{ background: `${proj.accent}22`, borderColor: proj.accent }}>
                        <span className="projects-grid-live-dot" style={{ background: proj.accent, boxShadow: `0 0 8px ${proj.accent}` }} />
                        <span style={{ color: proj.accent, fontWeight: 700 }}>PRODUCTION</span>
                      </div>
                    ) : proj.live !== '#' ? (
                      <div className="projects-grid-live-badge">
                        <span className="projects-grid-live-dot" />
                        <span>LIVE</span>
                      </div>
                    ) : (
                      <div className="projects-grid-live-badge" style={{ background: 'rgba(248, 197, 85, 0.12)', borderColor: 'rgba(248, 197, 85, 0.35)' }}>
                        <span className="projects-grid-live-dot" style={{ background: 'var(--syn-yellow)', boxShadow: '0 0 8px var(--syn-yellow)' }} />
                        <span style={{ color: 'var(--syn-yellow)', fontWeight: 600 }}>SOURCE REPO</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="projects-grid-body">
                    <h3 className="projects-grid-title">{proj.label}</h3>
                    <p className="projects-grid-desc">{proj.description}</p>

                    {/* Card Footer: Tech Stack & Actions Dock */}
                    <div className="projects-grid-footer">
                      <div className="projects-grid-tech-wrap">
                        {proj.tech.map((t) => {
                          const isPillActive = selectedTech.toLowerCase() === t.toLowerCase() || (selectedTech === 'AI / ML' && ['groq api', 'deep learning', 'computer vision', 'cnn', 'medical ai'].includes(t.toLowerCase()));
                          return (
                            <button
                              key={t}
                              type="button"
                              className={`projects-tech-pill projects-tech-pill-btn ${isPillActive ? 'active' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTechChange(t);
                              }}
                              title={`Filter projects by ${t}`}
                              aria-label={`Filter projects by ${t}`}
                            >
                              {PROJECT_TECH_ICONS[t] || <FiCode size={10} className="project-tech-icon" />}
                              <span>{t}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Action Buttons */}
                      <div className="projects-grid-actions">
                        {proj.isPaper ? (
                          <>
                            <a
                              href={proj.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="projects-btn projects-btn-solid"
                              title="Read IEEE Paper"
                              style={{ background: 'var(--name-grad)', color: '#0d1117', fontWeight: 600 }}
                            >
                              <FiExternalLink size={14} /> IEEE Paper
                            </a>
                            <a
                              href="#research"
                              className="projects-btn projects-btn-outline"
                              title="View Research Summary"
                              onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                            >
                              <FiFileText size={14} /> Details
                            </a>
                          </>
                        ) : proj.isCommercial ? (
                          <>
                            <a
                              href="#experience"
                              className="projects-btn projects-btn-solid"
                              title="View Periscale AI Internship Role"
                              style={{ background: proj.accent, color: '#ffffff', fontWeight: 700 }}
                              onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                            >
                              <FiLayers size={14} /> Internship Role ↗
                            </a>
                          </>
                        ) : (
                          <>
                          {proj.live !== '#' ? (
                            <>
                              {proj.github !== '#' && (
                                <a
                                  href={proj.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="projects-btn projects-btn-outline"
                                  title="View Source Code"
                                >
                                  <FaGithub size={14} /> Code
                                </a>
                              )}
                              <a
                                href={proj.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects-btn projects-btn-solid"
                                title="Launch Live Application"
                              >
                                <FiExternalLink size={14} /> Launch Demo
                              </a>
                            </>
                          ) : (
                            <>
                              <a
                                href={proj.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects-btn projects-btn-solid"
                                title="Explore GitHub Repository"
                                style={{ background: 'var(--syn-cyan)', color: '#0d1117', fontWeight: 600 }}
                              >
                                <FaGithub size={14} /> View Repo
                              </a>
                              <span 
                                className="projects-btn-pending"
                                title="Full-stack application available in repo; public deployment in progress"
                              >
                                <span className="projects-pending-dot" />
                                <span>Demo Soon</span>
                              </span>
                            </>
                          )}
                          </>
                        )}
                        {proj.caseStudy && (
                          <button
                            type="button"
                            className="projects-btn projects-btn-case-study"
                            onClick={() => setCaseStudyProject(proj)}
                            title="View Architecture & Case Study"
                          >
                            <FiCpu size={14} /> Case Study
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* Case Study / Architecture Modal */}
      <AnimatePresence>
        {caseStudyProject && caseStudyProject.caseStudy && (
          <motion.div
            className="cs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCaseStudyProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cs-modal-title"
          >
            <motion.div
              className="cs-modal-window"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ '--cs-accent': caseStudyProject.accent || 'var(--syn-cyan)' }}
            >
              {/* IDE Window Header */}
              <div className="cs-modal-header">
                <div className="cs-modal-dots">
                  <span className="cs-dot cs-dot-red" />
                  <span className="cs-dot cs-dot-yellow" />
                  <span className="cs-dot cs-dot-green" />
                </div>
                <span className="cs-modal-filename">
                  {caseStudyProject.name.toLowerCase()}-architecture.md
                </span>
                <button
                  type="button"
                  className="cs-modal-close"
                  onClick={() => setCaseStudyProject(null)}
                  aria-label="Close case study"
                >
                  <FiX size={18} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="cs-modal-body">
                <div className="cs-modal-title-row">
                  <span
                    className="cs-modal-badge"
                    style={{
                      color: caseStudyProject.accent,
                      borderColor: `${caseStudyProject.accent}45`,
                      background: `${caseStudyProject.accent}15`,
                    }}
                  >
                    CASE STUDY // ARCHITECTURE
                  </span>
                  <h3 id="cs-modal-title" className="cs-modal-title">
                    {caseStudyProject.label}
                  </h3>
                </div>

                {/* 3 Architectural Sections */}
                <div className="cs-sections">
                  <div className="cs-section-card">
                    <span className="cs-section-tag" style={{ color: 'var(--syn-pink)' }}>
                      01 // PROBLEM
                    </span>
                    <p className="cs-section-text">{caseStudyProject.caseStudy.problem}</p>
                  </div>

                  <div className="cs-section-card">
                    <span className="cs-section-tag" style={{ color: 'var(--syn-cyan)' }}>
                      02 // ARCHITECTURE &amp; SOLUTION
                    </span>
                    <p className="cs-section-text">{caseStudyProject.caseStudy.architecture}</p>
                  </div>

                  <div className="cs-section-card">
                    <span className="cs-section-tag" style={{ color: 'var(--syn-green)' }}>
                      03 // KEY IMPACT
                    </span>
                    <ul className="cs-impact-list">
                      {caseStudyProject.caseStudy.impact.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="cs-tech-wrap">
                  <span className="cs-tech-heading">STACK USED:</span>
                  <div className="cs-tech-chips">
                    {caseStudyProject.tech.map((t) => (
                      <span key={t} className="projects-tech-pill">
                        {PROJECT_TECH_ICONS[t]}
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="cs-modal-footer">
                  {caseStudyProject.github !== '#' && (
                    <a
                      href={caseStudyProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects-btn projects-btn-outline"
                    >
                      <FaGithub size={15} /> Source Code
                    </a>
                  )}
                  {caseStudyProject.live !== '#' && (
                    <a
                      href={caseStudyProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects-btn projects-btn-solid"
                    >
                      <FiExternalLink size={15} /> {caseStudyProject.isPaper ? 'Read on IEEE Xplore' : 'Live Demo'}
                    </a>
                  )}
                  {caseStudyProject.isCommercial && (
                    <a
                      href="#experience"
                      className="projects-btn projects-btn-solid"
                      style={{ background: caseStudyProject.accent, color: '#fff' }}
                      onClick={(e) => {
                        e.preventDefault();
                        setCaseStudyProject(null);
                        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <FiLayers size={15} /> View Internship Role
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </section>
  );
};

export default Projects;
