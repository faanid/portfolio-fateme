"use client";

import type React from "react";
import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";

const projects = [
  {
    id: "zarsaham",
    number: "01",
    name: "Zarsaham",
    kind: "FINTECH · PROFESSIONAL",
    description:
      "A gold trading experience with live market data, wallet flows, authentication, and a responsive dashboard.",
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "Tailwind"],
    href: "https://zarsaham.com/",
    code: "",
    art: "gold",
    featured: true,
  },
  {
    id: "hacker-news",
    number: "02",
    name: "Hacker News Reader",
    kind: "FRONTEND · OPEN SOURCE",
    description:
      "A fast Hacker News reader with story categories, nested discussions, saved favourites, and resilient API states.",
    stack: ["JavaScript", "Vite", "REST API", "CSS"],
    href: "",
    code: "https://github.com/faanid/Hacker-News-clone",
    art: "news",
    featured: true,
  },
  {
    id: "nectar",
    number: "03",
    name: "Nectar API",
    kind: "BACKEND · PERSONAL",
    description:
      "A tour-booking API with JWT authentication, role-based access, geospatial search, reviews, and secure query features.",
    stack: ["Node.js", "Express", "MongoDB", "JWT"],
    href: "",
    code: "https://github.com/faanid/nectar",
    art: "nectar",
    featured: true,
  },
  {
    id: "cyberia",
    number: "04",
    name: "Cyberia Architecture",
    kind: "FRONTEND · CHALLENGE",
    description:
      "A responsive architecture studio portfolio with project galleries, detail pages, and validated contact flows.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    href: "https://cyberia-tech-challenge.netlify.app/",
    code: "https://github.com/faanid/cyberia-tech-challenge",
    art: "cyberia",
    featured: false,
  },
  {
    id: "battery-soh",
    number: "05",
    name: "EV Battery Intelligence",
    kind: "ENGINEERING · RESEARCH",
    description:
      "Battery state-of-health estimation with neural networks and state-of-charge estimation using a Kalman filter.",
    stack: ["Python", "ANN", "Kalman Filter", "Proteus"],
    href: "",
    code: "https://github.com/faanid/soh-litium-battery-ev",
    art: "battery",
    featured: false,
  },
  {
    id: "leetcode",
    number: "06",
    name: "Algorithm Notes",
    kind: "PROBLEM SOLVING",
    description:
      "An evolving collection of data-structure and algorithm solutions, with clear approaches and complexity notes.",
    stack: ["TypeScript", "JavaScript", "Algorithms", "Big O"],
    href: "",
    code: "https://github.com/faanid/leetcode-solutions",
    art: "code",
    featured: false,
  },
  {
    id: "codestar",
    number: "07",
    name: "CodeStar Challenge",
    kind: "ACHIEVEMENT · QUERA",
    description:
      "Solutions from the Mahyamn Codestar Bootcamp entry contest — ranked 10th in the final leaderboard.",
    stack: ["Problem Solving", "Algorithms", "Quera"],
    href: "",
    code: "https://github.com/faanid/codestar-mahyamn-solutions",
    art: "award",
    featured: false,
  },
];

const skillGroups = [
  {
    label: "01 / INTERFACE",
    title: "Frontend",
    color: "lime",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Material UI", "shadcn/ui"],
  },
  {
    label: "02 / DATA FLOW",
    title: "State & APIs",
    color: "violet",
    items: ["Redux Toolkit", "Zustand", "TanStack Query", "REST APIs", "Axios", "React Hook Form", "Zod"],
  },
  {
    label: "03 / BEYOND UI",
    title: "Engineering",
    color: "orange",
    items: ["Node.js", "Express", "MongoDB", "Git", "GitHub", "Storybook", "Jest", "Vite", "Figma"],
  },
];

const experience = [
  {
    period: "JUL 2025 — NOW",
    company: "Zarsaham",
    role: "Frontend Developer",
    detail:
      "Building fintech product experiences across market data, wallet, payments, and account flows with Next.js and TypeScript.",
    tags: ["Next.js", "TypeScript", "Redux Toolkit"],
  },
  {
    period: "MAR 2024 — JUL 2025",
    company: "Nextera",
    role: "Frontend Developer",
    detail:
      "Developed reusable UI and responsive dashboards for a smart CCTV platform, including real-time WebSocket integration and Storybook documentation.",
    tags: ["React", "Material UI", "WebSocket", "Storybook"],
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/faanid", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fateme-kharazmi/", Icon: Linkedin },
  { label: "Email", href: "mailto:fatemekharazmie@gmail.com", Icon: Mail },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}

function PixelCharacter() {
  return (
    <div className="pixel-character" aria-label="A tiny pixel character walking through the portfolio">
      <div className="pixel-shadow" />
      <div className="pixel-sprite">
        <i className="pixel-hair" />
        <i className="pixel-face" />
        <i className="pixel-body" />
        <i className="pixel-arm pixel-arm-left" />
        <i className="pixel-arm pixel-arm-right" />
        <i className="pixel-leg pixel-leg-left" />
        <i className="pixel-leg pixel-leg-right" />
      </div>
      <span className="pixel-label">FATEME.EXE</span>
    </div>
  );
}

function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.35,
  });
  const characterX = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? ["8vw", "8vw"] : ["7vw", "83vw"],
  );
  const trackScale = useTransform(smoothProgress, [0, 1], [0.08, 1]);
  const [chapter, setChapter] = useState(1);
  useMotionValueEvent(smoothProgress, "change", (value) => {
    setChapter(value < 0.25 ? 1 : value < 0.5 ? 2 : value < 0.75 ? 3 : 4);
  });

  return (
    <section ref={sectionRef} id="journey" className="journey-section">
      <div className="journey-sticky">
        <div className="journey-topline">
          <SectionEyebrow>THE SCROLL QUEST</SectionEyebrow>
          <motion.span className="chapter-counter">
            LEVEL <strong>{chapter}</strong> / 04
          </motion.span>
        </div>
        <div className="journey-copy">
          <p className="micro-label">A LITTLE BIT OF MY STORY</p>
          <h2>
            From circuits
            <br />
            to <span className="text-gradient">interfaces.</span>
          </h2>
          <p className="journey-description">
            An engineer's curiosity, a developer's mindset, and a love for
            making the complex feel simple.
          </p>
        </div>

        <div className="game-world" aria-label="A scrolling pixel-art journey with four milestones">
          <div className="game-sky">
            <span className="pixel-cloud cloud-one" />
            <span className="pixel-cloud cloud-two" />
            <span className="pixel-star star-one">✳</span>
            <span className="pixel-star star-two">✦</span>
            <span className="game-coordinate">WORLD_01 / 2026</span>
          </div>
          <div className="game-hills">
            <span className="hill hill-back" />
            <span className="hill hill-front" />
          </div>
          <div className="game-ground">
            <div className="ground-grid" />
            <div className="ground-path" />
            <div className="milestone milestone-one">
              <span className="milestone-icon">⌘</span>
              <span className="milestone-year">01 / ROOTS</span>
              <strong>Engineering</strong>
              <small>Problem-solving foundation</small>
            </div>
            <div className="milestone milestone-two">
              <span className="milestone-icon">{"</>"}</span>
              <span className="milestone-year">02 / BUILD</span>
              <strong>Frontend craft</strong>
              <small>React · TypeScript · UI</small>
            </div>
            <div className="milestone milestone-three">
              <span className="milestone-icon">✳</span>
              <span className="milestone-year">03 / SHIP</span>
              <strong>Real products</strong>
              <small>Fintech · dashboards · APIs</small>
            </div>
            <div className="milestone milestone-four">
              <span className="milestone-icon">↗</span>
              <span className="milestone-year">04 / NEXT</span>
              <strong>What's next?</strong>
              <small>More meaningful challenges</small>
            </div>
            <motion.div className="journey-progress" style={{ scaleX: trackScale }} />
            <motion.div className="character-position" style={{ x: characterX }}>
              <PixelCharacter />
            </motion.div>
          </div>
          <div className="game-hud">
            <span><i /> SCROLL TO MOVE</span>
            <span>↑ ↓ EXPLORE THE MAP</span>
          </div>
        </div>
        <div className="journey-footnote">
          <span>SCROLL-BASED STORYTELLING</span>
          <span>NO CONTROLLERS NEEDED <ArrowDown size={13} /></span>
        </div>
      </div>
    </section>
  );
}

export function PortfolioExperience() {
  const [activeProject, setActiveProject] = useState(0);
  const [filter, setFilter] = useState("ALL");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = projects.filter((project) => filter === "ALL" || project.kind.includes(filter));
  const selectedProject = visibleProjects[Math.min(activeProject, visibleProjects.length - 1)] ?? projects[0];

  const moveProject = (direction: number) => {
    setActiveProject((current) => (current + direction + visibleProjects.length) % visibleProjects.length);
  };

  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a href="#home" className="brand-mark" aria-label="Fateme Kharazmi home">
          <span className="brand-symbol">f<span>.</span></span>
          <span className="brand-name">FATEME KHARAZMI<small>DEVELOPER / CREATIVE THINKER</small></span>
        </a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Stack</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-grid" />
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-pulse" />
            AVAILABLE FOR THE RIGHT OPPORTUNITY
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            I turn ideas
            <br />
            into <span className="hero-highlight">interfaces<span className="hero-period">.</span></span>
          </motion.h1>
          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="hero-intro">
              I'm Fateme — a frontend developer crafting thoughtful digital
              experiences with <b>React, Next.js & TypeScript.</b>
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a>
              <a className="button-text" href="mailto:fatemekharazmie@gmail.com">Get in touch <ArrowRight size={15} /></a>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="hero-object"
          initial={{ opacity: 0, scale: 0.82, rotate: -9 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="object-ring ring-a" />
          <div className="object-ring ring-b" />
          <div className="object-core">
            <span className="core-top">CREATIVE<br />ENGINEERING</span>
            <Braces className="core-icon" strokeWidth={1.2} />
            <span className="core-bottom">BUILD / BREAK / REPEAT</span>
          </div>
          <span className="orbit-tag tag-top">UI × LOGIC</span>
          <span className="orbit-tag tag-bottom">EST. 2023</span>
          <span className="hero-cross cross-one">✳</span>
          <span className="hero-cross cross-two">✦</span>
        </motion.div>
        <div className="hero-meta">
          <span>BASED IN EUROPE · WORKING WORLDWIDE</span>
          <span>SCROLL TO EXPLORE <ArrowDown size={13} /></span>
        </div>
        <div className="hero-side-note">INDEPENDENT MIND. COLLABORATIVE SPIRIT.</div>
      </section>

      <div className="ticker" aria-label="Technologies">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
              {["REACT", "TYPESCRIPT", "NEXT.JS", "DESIGN SYSTEMS", "PERFORMANCE", "CREATIVE CODE"].map((item) => (
                <span key={item}>{item}<i>✳</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="about-section section-pad">
        <div className="section-index">01 <span>— ABOUT</span></div>
        <div className="about-layout">
          <div className="about-heading">
            <SectionEyebrow>A DEVELOPER WITH A DIFFERENT ANGLE</SectionEyebrow>
            <h2>Curiosity is my<br /><span className="text-gradient">favorite tool.</span></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I’m a frontend developer with an engineering mindset and a soft
              spot for the details people feel, even when they don't notice them.
            </p>
            <p>
              My background in electrical engineering shaped the way I approach
              software: understand the system, question assumptions, and make
              every part work together. Today, I focus on building clear,
              responsive, and maintainable web products.
            </p>
            <p>
              I enjoy collaborating with designers and engineers, turning
              complex requirements into useful interfaces, and continuously
              improving the quality behind the pixels.
            </p>
            <div className="social-row">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}>
                  <Icon size={17} /> {label} <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="about-stats">
          <div><strong>01</strong><span>Engineering<br />mindset</span></div>
          <div><strong>UI</strong><span>Human-first<br />interfaces</span></div>
          <div><strong>∞</strong><span>Always<br />learning</span></div>
          <div className="stat-note"><Sparkles size={19} /><span>Good software should<br />feel effortless.</span></div>
        </div>
      </section>

      <JourneySection />

      <section id="work" className="work-section section-pad">
        <div className="section-index">02 <span>— SELECTED WORK</span></div>
        <div className="work-heading">
          <div>
            <SectionEyebrow>THINGS I'VE BUILT</SectionEyebrow>
            <h2>Proof in the<br /><span className="text-gradient">pixels.</span></h2>
          </div>
          <p>A selection of product work, experiments, and engineering projects. Each one taught me something worth keeping.</p>
        </div>
        <div className="project-toolbar">
          <div className="project-filters" aria-label="Filter projects">
            {["ALL", "FRONTEND", "BACKEND", "ENGINEERING"].map((item) => (
              <button key={item} className={filter === item ? "filter-active" : ""} onClick={() => { setFilter(item); setActiveProject(0); }}>{item}</button>
            ))}
          </div>
          <span className="project-count">SHOWING {String(visibleProjects.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="project-showcase">
          <motion.div
            key={selectedProject.id}
            className={"project-visual art-" + selectedProject.art}
            initial={{ opacity: 0, x: 22, rotate: 1 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="art-grid" />
            <span className="art-index">PROJECT / {selectedProject.number}</span>
            <div className="art-scene">
              {selectedProject.art === "gold" && <><div className="gold-coin">Au</div><div className="gold-line" /><div className="gold-caption">LIVE<br />MARKET</div></>}
              {selectedProject.art === "news" && <><div className="news-window"><div className="window-bar"><i /><i /><i /></div><div className="news-title">HACKER<br />NEWS<span>.</span></div><div className="news-lines"><i /><i /><i /></div><div className="news-pill">TOP STORIES ↗</div></div></>}
              {selectedProject.art === "nectar" && <><div className="nectar-orb orb-large" /><div className="nectar-orb orb-small" /><div className="nectar-word">nectar<span>✳</span></div><div className="nectar-caption">EXPLORE<br />SOMEWHERE.</div></>}
              {selectedProject.art === "cyberia" && <><div className="cyber-block block-one" /><div className="cyber-block block-two" /><div className="cyber-block block-three" /><div className="cyber-word">FORM<br />FOLLOWS<br />FEELING.</div></>}
              {selectedProject.art === "battery" && <><div className="battery-shape"><i /><i /><i /><i /></div><div className="battery-wave">SOH / SOC</div><div className="battery-caption">ENERGY<br />INTELLIGENCE</div></>}
              {selectedProject.art === "code" && <><div className="code-symbol">{"{ }"}</div><div className="code-lines"><i /><i /><i /><i /></div><div className="code-caption">THINK<br />IN PATTERNS.</div></>}
              {selectedProject.art === "award" && <><div className="award-medal">10<span>TH</span></div><div className="award-caption">RANKED<br />ON QUERA</div><div className="award-spark">✳</div></>}
            </div>
            <span className="art-bottom-label">FATEME KHARAZMI / DIGITAL WORKS</span>
          </motion.div>
          <motion.div key={selectedProject.id + "-info"} className="project-info" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="project-meta"><span>{selectedProject.kind}</span><span>{selectedProject.number} / 0{projects.length}</span></div>
            <h3>{selectedProject.name}</h3>
            <p>{selectedProject.description}</p>
            <div className="project-stack">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="project-links">
              {selectedProject.href && <a href={selectedProject.href} target="_blank" rel="noreferrer">VISIT PROJECT <ArrowUpRight size={15} /></a>}
              {selectedProject.code && <a href={selectedProject.code} target="_blank" rel="noreferrer"><Github size={15} /> SOURCE CODE <ArrowUpRight size={15} /></a>}
            </div>
            <div className="project-controls">
              <span>EXPLORE THE COLLECTION</span>
              <div>
                <button onClick={() => moveProject(-1)} aria-label="Previous project"><ArrowLeft size={17} /></button>
                <button onClick={() => moveProject(1)} aria-label="Next project"><ArrowRight size={17} /></button>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="project-pagination">
          {visibleProjects.map((project, index) => (
            <button key={project.id} className={index === activeProject ? "pagination-active" : ""} onClick={() => setActiveProject(index)} aria-label={"Show " + project.name}>
              <span>{project.number}</span><i />
            </button>
          ))}
        </div>
        <a className="all-projects-link" href="https://github.com/faanid?tab=repositories" target="_blank" rel="noreferrer">MORE ON GITHUB <MoveUpRight size={16} /></a>
      </section>

      <section id="skills" className="skills-section section-pad">
        <div className="section-index">03 <span>— THE TOOLKIT</span></div>
        <div className="skills-heading">
          <SectionEyebrow>MY EVERYDAY BUILDING BLOCKS</SectionEyebrow>
          <h2>Tools are only<br /><span className="text-gradient">part of the story.</span></h2>
          <p>I choose technology to solve the problem — not the other way around.</p>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <motion.article key={group.title} className={"skill-card skill-" + group.color} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.12 }}>
              <span className="skill-label">{group.label}</span>
              <div className="skill-icon">{index === 0 ? <Code2 /> : index === 1 ? <Braces /> : <Sparkles />}</div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              <span className="skill-card-index">0{index + 1}</span>
            </motion.article>
          ))}
        </div>
        <div className="skills-note"><span className="note-line" /><p>Currently exploring: <b>Node.js · System Design · Docker · Go</b></p><span className="note-line" /></div>
      </section>

      <section id="experience" className="experience-section section-pad">
        <div className="section-index">04 <span>— EXPERIENCE</span></div>
        <div className="experience-layout">
          <div className="experience-heading">
            <SectionEyebrow>WHERE I'VE MADE AN IMPACT</SectionEyebrow>
            <h2>Built with<br /><span className="text-gradient">good people.</span></h2>
            <p>Real products, real constraints, and the kind of teamwork that makes the work better.</p>
          </div>
          <div className="experience-list">
            {experience.map((item, index) => (
              <motion.article key={item.company} className="experience-item" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.12 }}>
                <span className="experience-period">{item.period}</span>
                <div className="experience-main">
                  <div className="experience-title"><h3>{item.company}</h3><span>{item.role}</span></div>
                  <p>{item.detail}</p>
                  <div className="experience-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <ArrowUpRight className="experience-arrow" size={19} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-grid" />
        <div className="contact-content">
          <SectionEyebrow>HAVE SOMETHING GOOD IN MIND?</SectionEyebrow>
          <h2>Let's make<br /><span>it happen.</span></h2>
          <p>Have a product to build, a team to join, or an interesting problem to solve? My inbox is open.</p>
          <a className="contact-button" href="mailto:fatemekharazmie@gmail.com">Start a conversation <ArrowUpRight size={18} /></a>
          <div className="contact-bottom">
            <a href="mailto:fatemekharazmie@gmail.com"><Mail size={15} /> fatemekharazmie@gmail.com</a>
            <div>{socials.slice(0, 2).map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17} /></a>)}</div>
          </div>
        </div>
        <div className="contact-stamp">LET'S<br />BUILD<br />SOMETHING<br /><b>REAL.</b></div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">F<span>.</span>K</a>
        <span>DESIGNED & BUILT WITH INTENTION.</span>
        <span>© {new Date().getFullYear()} FATEME KHARAZMI</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
