# Ahnaf Rasheed | Full-Stack Developer Portfolio

A high-performance, developer-first portfolio built with **React 19**, **Vite 8**, and **Framer Motion**. This project features a sophisticated **IDE-themed** aesthetic, blending modern glassmorphism with classic developer terminal elements, interactive CLI controls, and comprehensive engineering showcases.

![Portfolio Preview](public/ahnaf-dp.png)

## 🌐 Live Demo & Deployment
- **Production URL**: [portfolio-ahnaf-xi.vercel.app](https://portfolio-ahnaf-xi.vercel.app)
- **Deployment Platform**: [Vercel](https://vercel.com/)
- **Repository**: [github.com/ah-nd-naf/Portfolio_Ahnaf](https://github.com/ah-nd-naf/Portfolio_Ahnaf)

---

## ✨ Key Features & Highlights

- 🖥️ **IDE-Themed UI & Design System**: A unique asymmetric layout inspired by modern code editors (VS Code / JetBrains) with custom syntax-highlighted color tokens and hardware-accelerated glassmorphism.
- ⚡ **Interactive Command Palette & Cyber Terminal (`⌘K` / `Ctrl+K`)**: Universal spotlight search and interactive terminal shell modal with fuzzy searching, keyboard navigation (<kbd>↑</kbd> <kbd>↓</kbd> <kbd>↵</kbd>), and executable CLI commands (`help`, `projects`, `skills`, `whoami`, `neofetch`, `sudo hire`, `goto`).
- 💼 **Industry Experience Showcase**: Dedicated experience timeline featuring current role as **Software Engineer at Peace Systems Limited** (Nov 2026 – Present) and completed internship as **Full-Stack Developer Intern at Periscale AI** (Aug 1, 2026 – Oct 31, 2026), with production e-commerce and server-side analytics breakdowns.
- 🔬 **IEEE-Published Research & Citation Drawer**: Dedicated academic showcase for peer-reviewed medical AI paper (**3C-Net** in IEEE Xplore) with 1-click **BibTeX** and **APA** citation copying drawers.
- 📄 **Interactive In-Browser CV Modal**: Full-featured resume preview modal with direct PDF download (`Ahnaf_Rasheed_CV.pdf`), pop-out tab support, and <kbd>Esc</kbd> keyboard dismissal.
- 🎡 **Dynamic Projects Showcase, Case Studies & Dual View**: 11-project filterable showcase with interactive carousel slider, grid matrix view, category chips, tech stack sub-filters, and **Case Study / Architecture Modals** (`Problem → Architecture → Key Impact`) for flagship builds.
- 📊 **Live GitHub Activity Telemetry & Contribution Heatmap**: Interactive 52-week GitHub contribution dot heatmap (with daily hover/tap commit tooltips), real-time repository telemetry, language distribution meters, and `sessionStorage` caching to prevent rate-limiting.
- 🌿 **Git-Log Qualifications Timeline**: Academic roadmap rendered as an interactive Git commit graph (`git log --graph --oneline`), complete with branch curves, commit hashes, and tag badges.
- 🎢 **Infinite Tech Marquees**: Dual-direction, seamless marquee rows displaying frontend, backend, database, and devops proficiencies.
- 🌌 **Optimized Reactive Particle Background**: Canvas-based interactive particle network responding dynamically to cursor physics with mobile frame-throttling and zero memory leaks.
- 🧭 **Modern 3-Column Footer & IDE Status Dock**: Comprehensive navigation directory, live project availability pulse badge, developer social links, and real-time IDE telemetry dock.
- 📱 **100% Mobile & Touch Optimized**: Drawer navigation, touch-friendly swipeable cards, fluid typography, and iOS auto-zoom prevention.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Frontend Core** | [React 19](https://react.dev/), [Vite 8](https://vite.dev/), Modern ESNext JavaScript |
| **Styling & Theme** | Custom Design System (Vanilla CSS3 Tokens, Modular CSS, Glassmorphism) |
| **Motion & Physics** | [Framer Motion](https://www.framer.com/motion/), HTML5 Canvas Particles |
| **Icons & Typography** | [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome, Simple Icons, Feather), [Lucide React](https://lucide.dev/), JetBrains Mono, Inter |
| **Forms & Delivery** | Web3Forms API with instant direct client-side fallback |
| **SEO & Telemetry** | Semantic HTML5, OpenGraph, JSON-LD Structured Data, Web App Manifest (`site.webmanifest`), `robots.txt`, `sitemap.xml` |
| **Automation** | Headless Puppeteer (`screenshot.js`) for automatic production UI captures |
| **Hosting & CI/CD** | [Vercel](https://vercel.com/) with automated Git push deployments |

---

## 📑 Portfolio Sections Breakdown

```
[Hero] ➔ [About] ➔ [Experience] ➔ [Projects] ➔ [GitHub Telemetry] ➔ [Research] ➔ [Skills] ➔ [Education] ➔ [Contact] ➔ [Footer]
```

### 1. Hero Section (`#hero`)
- Professional portrait with cyber glow accents and floating tech stickers.
- Multi-role animated terminal typing effect (`Web Developer`, `MERN & PERN STACK`, `Django REST`, `Full-Stack Builder`).
- Quick actions: Direct navigation to GitHub, **Preview / Download CV** modal button, **Get In Touch**, and 1-click **Copy Email** button.

### 2. About Me (`#about`)
- Biography detailing full-stack software engineering across frontend, backend, and databases, paired with an IDE-styled `// core philosophy` callout card.
- Interactive **Developer Object** code block (`developer.config.js`) styled in JavaScript syntax with animated line-by-line typing.
- 4-card **Quick Highlights Strip** (`Software Engineer @ Peace Systems Ltd`, `11+ Full-Stack Projects`, `IEEE Published Researcher`, `B.Sc. CSE @ BRAC University`) and direct CV inspection trigger.

### 3. Work Experience (`#experience`)
- **Peace Systems Limited** (`psl.solutions`) — **Software Engineer** (November 2026 – Present · Dhaka, Bangladesh):
  - Contributing to full-stack web development and scalable digital solutions using Next.js, Django REST, FastAPI, Node.js, Python, TypeScript, and PostgreSQL.
- **Periscale AI** (`periscale.ai`) — **Full-Stack Developer Intern** (August 1, 2026 – October 31, 2026 · Completed):
  - **Periscale E-Commerce Platform**: Multi-channel storefront with 60-second catalog builder, 1-click Daraz/Shopify synchronization, AI fraud protection, and bilingual EN/BN localization.
  - **Periscale Server CAPI & Analytics Hub**: First-party server-side tracking (Meta CAPI, TikTok CAPI, GA4 Server) recovering 100% ad signals with 8.5+ EMQ score and sub-0.02s latency.
  - **Gammify Platform**: Digital gaming cards and e-commerce UI/UX component architecture.
  - **Client Enterprise Solutions**: Relational PostgreSQL schemas, secure REST routing, and custom frontend views.

### 4. Featured Projects Showcase (`#projects`)
- Interactive carousel slider, categorized grid view, and **Case Study / Architecture Modals** (`Problem`, `Architecture & Solution`, `Key Impact`) featuring **11 production & full-stack applications**:
  1. **AI Resume Analyzer**: AI-powered ATS evaluation SaaS with keyword gap analysis, Groq Vision OCR, and PDF report downloads.
  2. **Periscale E-Commerce Engine**: Enterprise social commerce platform & merchant sync engine.
  3. **Periscale Server CAPI & Analytics Hub**: Real-time server-side conversion signal tracking & analytics dashboard.
  4. **3C-Net Research**: Automated cervical cancer cytology classification deep learning model (IEEE Xplore).
  5. **Aurae Luxury E-Commerce**: Full-stack fashion platform with OTP JWT authentication and SSLCommerz payment integration.
  6. **Social Media App**: Full-stack community network with real-time posts, nested comments, and user avatars.
  7. **Authentication System**: Production-grade MERN authentication boilerplate with JWT and protected routing.
  8. **Pet Rescue Platform**: Full-stack animal rescue and adoption management portal with MERN CRUD APIs.
  9. **PetSite**: Responsive pet adoption showcase with interactive application workflows.
  10. **Aesthetic Restaurant**: Full-stack culinary showcase with Python backend reservation management.
  11. **Student Management System**: Academic enterprise ERP portal with grade analytics and attendance tracking.

### 5. Live GitHub Activity & Metrics (`#activity`)
- Interactive **52-week GitHub Contribution Dot Heatmap** (deep amber/orange palette, month & weekday labels, hover/tap daily commit readout, and auto-scrolled to latest months on mobile).
- Real-time active repository list and primary language distribution telemetry.
- Built-in `sessionStorage` caching mechanism for zero-latency load times and rate-limit immunity.

### 6. Research & Publications (`#research`)
- Academic publication indexed in **IEEE Xplore**:
  - **Title**: *"3C-Net: Cervical Cancer Cell Classification from Liquid-Based Cytology Pap Smear Images using Deep Learning Techniques"*
  - **Conference**: 2025 4th International Conference on Biomedical Engineering, Computer and Information Technology for Health (**BECITHCON**)
  - **DOI**: [10.1109/BECITHCON69222.2025.11504298](https://doi.org/10.1109/BECITHCON69222.2025.11504298)
  - **Interactive Drawer**: Built-in 1-click copy tools for **BibTeX** and **APA** citation formats.

### 7. Tech Arsenal & Skills (`#skills`)
- Dual-row infinite scrolling tech marquees.
- Categorized skill breakdown: Languages, Frontend, Backend & APIs, Databases & Cloud Tools.

### 8. Qualifications & Education (`#qualification`)
- Git commit graph timeline (`git log --graph --oneline`):
  - **M.Sc. in Computer Science**: Planning & postgraduate research preparation.
  - **B.Sc. in Computer Science & Engineering**: BRAC University (Graduated, with published IEEE thesis).
  - **Higher Secondary Certificate (HSC)**: BN School & College, Khulna (Science).
  - **Secondary School Certificate (SSC)**: BN School & College, Khulna (Science).

### 9. Contact Terminal & Direct Message Modal (`#contact` & `ContactModal.jsx`)
- macOS-styled terminal window with simulated session teardown:
  - Interactive spinner animation and `process.exit(0)` terminal simulation.
  - Animated typewriter farewell sign-off.
  - Direct connection cards for Email, Phone, GitHub, LinkedIn, and Facebook.
- **Interactive Direct Message Modal**:
  - 1-click inquiry presets (`💼 Hiring`, `🚀 Project`, `🤝 Collaboration`, `☕ Quick Question`).
  - Web3Forms API integration with built-in client delivery fallback.
  - 1-click email copy button with toast confirmation and mailto fallback.

### 10. In-Browser CV Modal (`CVModal.jsx`)
- Full-screen modal with frosted glass backdrop.
- In-browser PDF preview and 1-click direct download of `Ahnaf_Rasheed_CV.pdf`.
- Accessible from Header, Hero, About, and Command Palette.

### 11. Site Footer & IDE Status Dock
- **Column 1**: Brand identity, mission statement, and live project availability status pulse.
- **Column 2**: Direct site directory navigation links (`01 About` to `08 Resume / CV`).
- **Column 3**: Developer social connectivity grid and contact shortcuts.
- **IDE Status Dock**: Real-time status bar mimicking modern code editors (`status: active`, `env: prod`, `ping: 12ms`, `terminal: ⌘K`, `return toTop()`).

---

## ⌨️ Command Palette & CLI Terminal

The portfolio includes a developer-first command palette modal that can be toggled anywhere on the site:

### Hotkeys & Triggers
- **Keyboard Shortcut**: Press <kbd>Ctrl</kbd> + <kbd>K</kbd> (or <kbd>Cmd</kbd> + <kbd>K</kbd> on macOS) or <kbd>`</kbd> (backtick).
- **UI Triggers**: Click the **Terminal [⌘K]** button in the top navbar, mobile navigation drawer, or the system status bar in the footer.

### Executable Commands
- `help` — Render interactive Command Matrix cards with click triggers.
- `whoami` / `about` — Display developer ID badge and bio.
- `experience` / `work` — Display dual-card work timeline (Peace Systems Limited & Periscale AI).
- `skills` — Render categorized visual skill radar grid.
- `projects` — Display rich project cards with live links and repository shortcuts.
- `cv` — Launch the in-browser resume preview modal.
- `neofetch` — Display ASCII system telemetry & developer specs.
- `contact` / `socials` — Interactive contact cards with 1-click email copy.
- `goto <section>` — Jump directly to `hero`, `about`, `experience`, `projects`, `research`, `skills`, `education`, or `contact`.
- `sudo hire` — Access granted easter egg and fast-track to contact form.
- `clear` / `exit` — Clear terminal buffer or close modal.

---

## 📂 Project Structure

```
Portfolio/
├── public/
│   ├── Ahnaf_Rasheed_CV.pdf          # Resume document for modal & downloads
│   ├── ahnaf-dp.png                  # High-res profile portrait
│   ├── 3C-Net-Research.png           # Research paper preview
│   ├── AI-Resume-Analyzer.png        # SaaS project preview
│   ├── Periscale-Ecommerce.png       # Enterprise platform preview
│   ├── Periscale-Analytics.png       # Enterprise analytics preview
│   ├── Aurae-Ecommerce.png           # E-commerce project preview
│   ├── social-media-app.png          # Social network preview
│   ├── Authentication-System.png     # Auth system preview
│   ├── PetSite.png                   # PetSite project preview
│   ├── mern-project.png              # Pet Rescue platform preview
│   ├── Aesthetic-Restaurant.png      # Restaurant platform preview
│   ├── Student-Management-System.png # Academic ERP preview
│   ├── peace-systems-logo.png        # Peace Systems Limited company logo
│   ├── periscale-logo.png            # Periscale AI company logo
│   ├── site.webmanifest              # Web application manifest
│   ├── robots.txt                    # Search crawler configuration
│   └── sitemap.xml                   # Search engine sitemap
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                # Responsive header & command palette trigger
│   │   ├── Hero.jsx                  # Hero intro, portrait & synchronized typing
│   │   ├── About.jsx                 # Bio & interactive Developer Object
│   │   ├── Experience.jsx            # Peace Systems Limited & Periscale AI experience showcase
│   │   ├── Experience.css            # Modular styles for Experience section
│   │   ├── Projects.jsx              # 11-project carousel slider & grid matrix
│   │   ├── Projects.css              # Modular styles for Projects section
│   │   ├── GithubStats.jsx           # Live GitHub contributions & repo metrics
│   │   ├── GithubStats.css           # Modular styles for GitHub Stats
│   │   ├── Research.jsx              # IEEE publication & citation drawer
│   │   ├── Research.css              # Modular styles for Research section
│   │   ├── Skills.jsx                # Dual infinite marquees & tech stack
│   │   ├── Qualification.jsx         # Git commit graph timeline
│   │   ├── Contact.jsx               # Terminal session teardown & socials
│   │   ├── ContactModal.jsx          # Interactive Web3Forms message modal
│   │   ├── CVModal.jsx               # Interactive PDF resume preview modal
│   │   ├── CommandPalette.jsx        # Universal spotlight & CLI shell modal
│   │   └── ParticleBackground.jsx    # Responsive HTML5 canvas particle network
│   ├── App.jsx                       # Root layout, modal suspense & IDE footer
│   ├── index.css                     # Global IDE design system & tokens
│   └── main.jsx                      # Application entry point
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 1. Clone the repository
```bash
git clone https://github.com/ah-nd-naf/Portfolio_Ahnaf.git
cd Portfolio_Ahnaf
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables (Optional)
Create a `.env` file in the root directory if you wish to configure your custom Web3Forms access key for direct email delivery:
```bash
# Copy example environment configuration
cp .env.example .env
```
Inside `.env`:
```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_key_here
```
*(Note: A reliable client fallback is pre-configured, so contact submissions work out-of-the-box even without a custom key).*

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production
```bash
npm run build
```

---

## 👨‍💻 Author & Contact

**Md. Ahnaf Rasheed**  
Full-Stack Web Developer & Software Engineer  
- 🌐 **Portfolio**: [portfolio-ahnaf-xi.vercel.app](https://portfolio-ahnaf-xi.vercel.app)  
- 💻 **GitHub**: [@ah-nd-naf](https://github.com/ah-nd-naf)  
- 💼 **LinkedIn**: [linkedin.com/in/ahnafrasheed](https://linkedin.com/in/ahnafrasheed/)  
- 📘 **Facebook**: [facebook.com/share/192K2vokxv/](https://www.facebook.com/share/192K2vokxv/)  

---

*Designed & Engineered by Ahnaf Rasheed © 2026. Built with modern web standards.*
