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
    kind: "FRONTEND · FINTECH · PROFESSIONAL",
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
    code: "",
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
  {
    id: "code-racer",
    number: "08",
    name: "Code Racer",
    kind: "FRONTEND · BACKEND · FULL-STACK · OPEN SOURCE",
    description: "A real-time multiplayer coding experience built as a monorepo, with a dedicated WebSocket service and shared application packages.",
    stack: ["TypeScript", "React", "WebSocket", "Node.js"],
    href: "",
    code: "https://github.com/faanid/code-racer",
    art: "race",
    featured: true,
  },
  {
    id: "cybersecurity-labs",
    number: "09",
    name: "Cybersecurity Labs",
    kind: "ENGINEERING · SECURITY",
    description: "A learning-in-public repository covering application security, authentication, cryptography, operating systems, networking, and practical labs.",
    stack: ["Security", "Cryptography", "Networking", "Linux"],
    href: "",
    code: "https://github.com/faanid/cyber-security-labs-sbu",
    art: "security",
    featured: true,
  },
  {
    id: "obstacle-robot",
    number: "10",
    name: "Obstacle-Avoiding Robot",
    kind: "ENGINEERING · ROBOTICS",
    description: "An Arduino-based autonomous robot that detects nearby obstacles and changes direction to navigate around them.",
    stack: ["Arduino", "C++", "Sensors", "Embedded Systems"],
    href: "",
    code: "https://github.com/faanid/robot-obstacle_avoidance",
    art: "robot",
    featured: true,
  },
];

const skillGroups = [
  {
    label: "01 / INTERFACE",
    title: "Frontend",
    color: "lime",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Material UI", "shadcn/ui", "Responsive Design", "Figma"],
  },
  {
    label: "02 / DATA FLOW",
    title: "State & APIs",
    color: "violet",
    items: ["Redux Toolkit", "Zustand", "TanStack Query", "REST APIs", "Axios", "React Hook Form", "Zod", "Web Scraping", "WebSockets"],
  },
  {
    label: "03 / BEYOND UI",
    title: "Engineering",
    color: "orange",
    items: ["Node.js", "Express", "MongoDB", "Python", "MATLAB", "C/C++", "Arduino", "Proteus", "STM32", "Git", "GitHub", "Storybook", "Jest", "Vite", "Claude Code", "Trae IDE"],
  },
];

const experience = [
  {
    period: "SEP 2026 — PRESENT",
    company: "Iran Technical & Vocational Training Organization",
    role: "Software Developer — Web Development",
    roleDE: "Softwareentwicklerin — Webentwicklung",
    detail: "Frontend development for the Professional Association's website and contribution to the development of Apadana Technical & Vocational Training Institute's website.",
    detailDE: "Frontend-Entwicklung für die Website des Berufsverbands sowie Mitarbeit an der Website des technischen und beruflichen Ausbildungsinstituts Apadana.",
    tags: ["Web Development", "Frontend", "Apadana"],
  },
  {
    period: "OCT 2026 — NOV 2026",
    company: "Iran Technical & Vocational Training Organization",
    role: "Artificial Intelligence Instructor",
    roleDE: "Dozentin für Künstliche Intelligenz",
    detail: "Taught practical AI concepts and applications, introducing AI tools for productivity and content creation.",
    detailDE: "Vermittlung praktischer KI-Konzepte und Anwendungen sowie Einführung in KI-Tools für Produktivität und Content-Erstellung.",
    tags: ["Artificial Intelligence", "AI Tools", "Content Creation"],
  },
  {
    period: "SEP 2026 — NOV 2026",
    company: "Zarsaham",
    role: "Software Developer | AI-Assisted Development",
    roleDE: "Softwareentwicklerin | KI-gestützte Entwicklung",
    detail: "Used Claude Code and Trae IDE to analyze the codebase, restructure components, debug issues, and optimize the company's dashboard while maintaining control over implementation decisions and code quality.",
    detailDE: "Nutzung von Claude Code und Trae IDE zur Codeanalyse, Komponenten-Neustrukturierung, Fehlerbehebung und Optimierung des Dashboards — mit eigener Kontrolle über Implementierungsentscheidungen und Codequalität.",
    tags: ["Claude Code", "Trae IDE", "AI-assisted Development"],
  },
  {
    period: "JUL 2025 — OCT 2026",
    company: "Zarsaham",
    role: "Frontend Developer",
    roleDE: "Frontend-Entwicklerin",
    detail: "Built a gold-trading platform serving approximately 500 customers in a three-person team. Delivered a six-page public website and a nine-page dashboard with React, Next.js, TypeScript, and Tailwind CSS; integrated REST APIs, built a bidirectional gold calculator and price charts, and developed web-scraping workflows.",
    detailDE: "Entwicklung einer Goldhandelsplattform für rund 500 Kunden in einem dreiköpfigen Team. Umsetzung einer sechseitigen Website und eines neunteiligen Dashboards mit React, Next.js, TypeScript und Tailwind CSS; REST-API-Integration, Goldrechner, Preischarts und Web-Scraping.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    period: "APR 2025 — JUN 2025",
    company: "Zarsaham",
    role: "User Interface Designer",
    roleDE: "User-Interface-Designerin",
    detail: "Designed the company's new landing page and redesigned key dashboard and accounting interfaces. Created user flows, wireframes, high-fidelity Figma designs, and a reusable design system.",
    detailDE: "Gestaltung der neuen Landingpage und Überarbeitung zentraler Dashboard- und Buchhaltungsoberflächen. Erstellung von User Flows, Wireframes, detaillierten Figma-Designs und einem wiederverwendbaren Designsystem.",
    tags: ["Figma", "UI Design", "Design Systems", "Wireframing"],
  },
  {
    period: "MAR 2023 — APR 2025",
    company: "Nextera",
    role: "Frontend Developer",
    roleDE: "Frontend-Entwicklerin",
    detail: "Contributed to software and web projects, implemented tasks with HTML, CSS, and JavaScript, and gained practical experience with development workflows, Git, teamwork, and debugging.",
    detailDE: "Mitarbeit an Software- und Webprojekten mit HTML, CSS und JavaScript sowie praktische Erfahrung mit Entwicklungsprozessen, Git, Teamarbeit und Fehleranalyse.",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
  },
];

const experienceGroups = experience.reduce<Array<{ company: string; items: typeof experience }>>((groups, item) => {
  const existing = groups.find((group) => group.company === item.company);
  if (existing) existing.items.push(item);
  else groups.push({ company: item.company, items: [item] });
  return groups;
}, []);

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

function SpacePilot() {
  return (
    <div className="space-pilot" aria-label="A tiny astronaut exploring the solar system">
      <span className="pilot-shadow" />
      <span className="pilot-backpack" />
      <span className="pilot-helmet"><i /><b /></span>
      <span className="pilot-body" />
      <span className="pilot-boot pilot-boot-left" />
      <span className="pilot-boot pilot-boot-right" />
      <span className="pilot-label">EXPLORER_01</span>
    </div>
  );
}

function SpacecraftTrail() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.4 });
  const x = useTransform(progress, [0, 1], ["5vw", "86vw"]);
  const y = useTransform(progress, [0, 1], ["13vh", "82vh"]);
  const rotate = useTransform(progress, [0, 0.5, 1], [-12, 8, 24]);
  const scale = useTransform(progress, [0, 0.08, 0.92, 1], [0.72, 1, 1, 0.72]);
  return (
    <motion.div className="scrolling-spacecraft" style={{ x, y, rotate, scale }} aria-hidden="true">
      <span className="ship-aura" />
      <span className="ship-wing ship-wing-left" />
      <span className="ship-wing ship-wing-right" />
      <span className="ship-hull"><i /><b /></span>
      <span className="ship-engine"><i /></span>
      <span className="ship-trail" />
    </motion.div>
  );
}

function JourneySection({ isGerman }: { isGerman: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 58, damping: 23, mass: 0.4 });
  const pilotX = useTransform(smoothProgress, [0, 1], reduceMotion ? ["8%", "8%"] : ["8%", "91%"]);
  const pilotY = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ["60%", "28%", "68%", "24%", "58%"]);
  const [chapter, setChapter] = useState(1);
  useMotionValueEvent(smoothProgress, "change", (value) => {
    setChapter(value < 0.25 ? 1 : value < 0.5 ? 2 : value < 0.75 ? 3 : 4);
  });

  return (
    <section ref={sectionRef} id="journey" className="journey-section">
      <div className="journey-sticky">
        <div className="journey-topline">
          <SectionEyebrow>{isGerman ? "DAS SOLARSYSTEM-TAGEBUCH" : "THE SOLAR SYSTEM LOG"}</SectionEyebrow>
          <motion.span className="chapter-counter">{isGerman ? "SEKTOR" : "SECTOR"} <strong>{chapter}</strong> / 04</motion.span>
        </div>
        <div className="journey-copy">
          <p className="micro-label">{isGerman ? "EINE PERSÖNLICHE REISE DURCH DAS UNIVERSUM" : "A PERSONAL MISSION THROUGH THE UNIVERSE"}</p>
          <h2>{isGerman ? <>Ein neugieriger Geist.<br /><span className="text-gradient">Unendliche Umlaufbahn.</span></> : <>One curious mind.<br /><span className="text-gradient">Infinite orbit.</span></>}</h2>
          <p className="journey-description">{isGerman ? "Von den Grundlagen der Elektrotechnik bis zur Entwicklung digitaler Produkte — jeder Orbit steht für ein neues Kapitel." : "From engineering foundations to building products — every orbit marks a new chapter."}</p>
        </div>
        <div className="solar-system" aria-label="A scroll-driven journey through four planets">
          <div className="space-dust dust-a" /><div className="space-dust dust-b" /><div className="space-dust dust-c" />
          <span className="system-coordinate">{isGerman ? "MILCHSTRASSE / SEKTOR 2026" : "MILKY WAY / SECTOR 2026"}</span>
          <div className="planet-orbit orbit-mercury"><span className="planet planet-mercury" /></div>
          <div className="planet-orbit orbit-jupiter"><span className="planet planet-jupiter"><i /></span></div>
          <div className="planet-orbit orbit-neptune"><span className="planet planet-neptune" /></div>
          <div className="planet-orbit orbit-saturn"><span className="planet planet-saturn"><i /></span></div>
          <div className="sun-core"><span>CORE</span><b>FK</b></div>
          <div className="planet-caption caption-one"><small>01 / MERCURY</small><strong>{isGerman ? "Technische Wurzeln" : "Engineering roots"}</strong><span>{isGerman ? "Systemdenken" : "Systems thinking"}</span></div>
          <div className="planet-caption caption-two"><small>02 / JUPITER</small><strong>{isGerman ? "Frontend-Handwerk" : "Frontend craft"}</strong><span>React · TypeScript · UI</span></div>
          <div className="planet-caption caption-three"><small>03 / NEPTUNE</small><strong>{isGerman ? "Produkt-Orbit" : "Product orbit"}</strong><span>Fintech · Dashboards</span></div>
          <div className="planet-caption caption-four"><small>04 / SATURN</small><strong>{isGerman ? "Nächstes Ziel" : "Next destination"}</strong><span>{isGerman ? "Sinnvolles entwickeln" : "Build what matters"}</span></div>
          <motion.div className="pilot-position" style={{ x: pilotX, y: pilotY }}>
            <SpacePilot />
          </motion.div>
          <div className="solar-hud"><span><i /> {isGerman ? "SCROLLEN ZUM NAVIGIEREN" : "SCROLL TO NAVIGATE"}</span><span>{isGerman ? "ANTRIEB: NEUGIER" : "GRAVITY: CURIOSITY"}</span></div>
        </div>
        <div className="journey-footnote"><span>{isGerman ? "PERSÖNLICHES LOG · 4 PLANETEN" : "PERSONAL LOG · 4 PLANETARY STOPS"}</span><span>{isGerman ? "WEITER ENTDECKEN" : "KEEP EXPLORING"} <ArrowDown size={13} /></span></div>
      </div>
    </section>
  );
}

export function PortfolioExperience() {
  const [activeProject, setActiveProject] = useState(0);
  const [filter, setFilter] = useState("FRONTEND");
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"EN" | "DE">("EN");
  const [flippedSkill, setFlippedSkill] = useState<number | null>(null);
  const isGerman = language === "DE";
  const visibleProjects = projects.filter((project) => project.kind.includes(filter));
  const selectedProject = visibleProjects[Math.min(activeProject, visibleProjects.length - 1)] ?? projects[0];
  const projectDescriptionDE: Record<string, string> = {
    zarsaham: "Eine Goldhandelsplattform mit Live-Marktdaten, Wallet-Funktionen, Authentifizierung und responsivem Dashboard.",
    "hacker-news": "Ein schneller Hacker-News-Reader mit Kategorien, verschachtelten Diskussionen, gespeicherten Favoriten und robusten API-Zuständen.",
    nectar: "Eine Tour-Buchungs-API mit JWT-Authentifizierung, rollenbasiertem Zugriff, geografischer Suche und Bewertungen.",
    cyberia: "Ein responsives Portfolio für ein Architekturstudio mit Projektgalerien, Detailseiten und validierten Kontaktformularen.",
    "battery-soh": "Schätzung des Batteriezustands mit neuronalen Netzen sowie des Ladezustands mithilfe eines Kalman-Filters.",
    leetcode: "Eine wachsende Sammlung von Lösungen zu Datenstrukturen und Algorithmen mit Erklärungen und Komplexitätsanalysen.",
    codestar: "Lösungen aus einem Programmierwettbewerb mit Fokus auf Algorithmen und Problemlösung.",
    "code-racer": "Eine Echtzeit-Multiplayer-Coding-Anwendung in einem Monorepo mit eigenständigem WebSocket-Service.",
    "cybersecurity-labs": "Ein Lernrepository zu Anwendungssicherheit, Authentifizierung, Kryptografie, Betriebssystemen, Netzwerken und praktischen Übungen.",
    "obstacle-robot": "Ein autonomer Arduino-Roboter, der Hindernisse erkennt und seine Fahrtrichtung selbstständig anpasst.",
  };

  const moveProject = (direction: number) => {
    setActiveProject((current) => (current + direction + visibleProjects.length) % visibleProjects.length);
  };

  return (
    <main className="portfolio-shell">
      <div className="space-background" aria-hidden="true"><span className="star-layer star-layer-one" /><span className="star-layer star-layer-two" /><span className="star-layer star-layer-three" /></div>
      <SpacecraftTrail />
      <header className="site-header">
        <a href="#home" className="brand-mark" aria-label="Fateme Kharazmi home">
          <span className="brand-name">
            FATEME KHARAZMI
            <small className="brand-role">{isGerman ? "SOFTWAREENTWICKLERIN" : "SOFTWARE ENGINEER"}</small>
          </span>
        </a>
        <div className="nav-dock">
          <span className="nav-orbit-mark" aria-hidden="true" />
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>{isGerman ? "Über mich" : "About"}</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>{isGerman ? "Projekte" : "Selected work"}</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>{isGerman ? "Skills" : "Stack"}</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>{isGerman ? "Erfahrung" : "Experience"}</a>
            <a href="#education" onClick={() => setMenuOpen(false)}>{isGerman ? "Ausbildung" : "Education"}</a>
            <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>{isGerman ? "Kontakt" : "Let's talk"} <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <button className="language-toggle" onClick={() => setLanguage((current) => current === "EN" ? "DE" : "EN")} aria-label={isGerman ? "Switch to English" : "Auf Deutsch wechseln"}>{language === "EN" ? "DE" : "EN"}</button>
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
            {isGerman ? "OFFEN FÜR DIE RICHTIGE GELEGENHEIT" : "AVAILABLE FOR THE RIGHT OPPORTUNITY"}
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
              {isGerman ? <>Ich bin Fateme — Frontend-Entwicklerin und entwickle durchdachte digitale Erlebnisse mit <b>React, Next.js & TypeScript.</b></> : <>I'm Fateme — a frontend developer crafting thoughtful digital experiences with <b>React, Next.js & TypeScript.</b></>}
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">{isGerman ? "Projekte entdecken" : "Explore my work"} <ArrowUpRight size={16} /></a>
              <a className="button-text" href="mailto:fatemekharazmie@gmail.com">{isGerman ? "Kontakt aufnehmen" : "Get in touch"} <ArrowRight size={15} /></a>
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
          <span className="orbit-satellite satellite-a" /><span className="orbit-satellite satellite-b" />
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
          <span>{isGerman ? "SCROLLEN ZUM ENTDECKEN" : "SCROLL TO EXPLORE"} <ArrowDown size={13} /></span>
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
        <div className="section-index">01 <span>— {isGerman ? "ÜBER MICH" : "ABOUT"}</span></div>
        <div className="about-layout">
          <div className="about-heading">
            <SectionEyebrow>{isGerman ? "ENTWICKLERIN MIT EINER ANDEREN PERSPEKTIVE" : "A DEVELOPER WITH A DIFFERENT ANGLE"}</SectionEyebrow>
            <h2>{isGerman ? <>Neugier ist mein<br /><span className="text-gradient">wichtigstes Werkzeug.</span></> : <>Curiosity is my<br /><span className="text-gradient">favorite tool.</span></>}</h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              {isGerman ? "Ich bin Frontend-Entwicklerin mit technischem Denken und einem Blick für Details, die digitale Produkte intuitiv machen." : "I’m a frontend developer with an engineering mindset and a soft spot for the details people feel, even when they don't notice them."}
            </p>
            <p>
              {isGerman ? "Mein Hintergrund in Elektrotechnik prägt meine Herangehensweise an Software: Systeme verstehen, Annahmen hinterfragen und Komponenten sinnvoll verbinden. Heute entwickle ich klare, responsive und wartbare Webprodukte." : "My background in electrical engineering shaped the way I approach software: understand the system, question assumptions, and make every part work together. Today, I focus on building clear, responsive, and maintainable web products."}
            </p>
            <p>
              {isGerman ? "Ich arbeite gerne mit Designern und Entwicklern zusammen, übersetze komplexe Anforderungen in nützliche Interfaces und verbessere kontinuierlich die Qualität hinter den Pixeln." : "I enjoy collaborating with designers and engineers, turning complex requirements into useful interfaces, and continuously improving the quality behind the pixels."}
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
          <div><strong>TOP 8</strong><span>Technology Olympiad<br />Front-End Finalist</span></div>
          <div><strong>7th</strong><span>GoldenCode<br />among 1,000</span></div>
          <div><strong>∞</strong><span>Always<br />learning</span></div>
          <div className="stat-note"><Sparkles size={19} /><span>Good software should<br />feel effortless.</span></div>
        </div>
        <div className="credential-strip">
          <span className="credential-heading">{isGerman ? "ZERTIFIKATE & AUSZEICHNUNGEN" : "CERTIFICATIONS & RECOGNITION"}</span>
          <div className="credential-list">
            <span>Advanced Robotics</span>
            <span>Python Programming</span>
            <span>MATLAB Certified</span>
            <span>Advanced Arduino & Proteus</span>
            <span>Technology Olympiad — Front-End Finalist</span>
            <span>GoldenCode · Golrang Future Stars</span>
          </div>
        </div>
      </section>

      <JourneySection isGerman={isGerman} />

      <section id="work" className="work-section section-pad">
        <div className="section-index">02 <span>— {isGerman ? "AUSGEWÄHLTE PROJEKTE" : "SELECTED WORK"}</span></div>
        <div className="work-heading">
          <div>
            <SectionEyebrow>{isGerman ? "MEINE PROJEKTE" : "THINGS I'VE BUILT"}</SectionEyebrow>
            <h2>{isGerman ? <>Ideen werden<br /><span className="text-gradient">Realität.</span></> : <>Proof in the<br /><span className="text-gradient">pixels.</span></>}</h2>
          </div>
          <p>{isGerman ? "Eine Auswahl aus Produktentwicklung, Experimenten und Engineering-Projekten — jedes davon hat mich etwas Wichtiges gelehrt." : "A selection of product work, experiments, and engineering projects. Each one taught me something worth keeping."}</p>
        </div>
        <div className="project-toolbar">
          <div className="project-filters" aria-label="Filter projects">
            {["FRONTEND", "BACKEND", "ENGINEERING"].map((item) => (
              <button key={item} className={filter === item ? "filter-active" : ""} onClick={() => { setFilter(item); setActiveProject(0); }}>{item}</button>
            ))}
          </div>
          <span className="project-count">{isGerman ? "PROJEKTE" : "SHOWING"} {String(visibleProjects.length).padStart(2, "0")} {isGerman ? "PROJEKTE" : "PROJECTS"}</span>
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
              {selectedProject.art === "race" && <><div className="race-track"><i /><i /><i /></div><div className="race-code">{"</>"}</div><div className="race-caption">REAL-TIME<br />COLLABORATION</div></>}
              {selectedProject.art === "security" && <><div className="security-shield">⌑</div><div className="security-orbit" /><div className="security-caption">THINK<br />SECURELY.</div></>}
              {selectedProject.art === "robot" && <><div className="robot-head"><i /><b /></div><div className="robot-base" /><div className="robot-beam" /><div className="robot-caption">SENSE · THINK · MOVE</div></>}
            </div>
            <span className="art-bottom-label">FATEME KHARAZMI / DIGITAL WORKS</span>
          </motion.div>
          <motion.div key={selectedProject.id + "-info"} className="project-info" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="project-meta"><span>{selectedProject.kind}</span><span>{selectedProject.number} / 0{projects.length}</span></div>
            <h3>{selectedProject.name}</h3>
            <p>{isGerman ? projectDescriptionDE[selectedProject.id] : selectedProject.description}</p>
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
        <div className="section-index">03 <span>— {isGerman ? "TOOLKIT" : "THE TOOLKIT"}</span></div>
        <div className="skills-heading">
          <SectionEyebrow>{isGerman ? "DAS STERNBILD MEINER FÄHIGKEITEN" : "THE CONSTELLATION OF MY TOOLKIT"}</SectionEyebrow>
          <h2>{isGerman ? <>Jede Fähigkeit hat<br /><span className="text-gradient">ihre eigene Umlaufbahn.</span></> : <>Every skill has<br /><span className="text-gradient">its own orbit.</span></>}</h2>
          <p>{isGerman ? "Ich wähle Technologien, um Probleme zu lösen — nicht umgekehrt." : "I choose technology to solve the problem — not the other way around."}</p>
        </div>
        <div className="skill-grid skill-constellation">
          {skillGroups.map((group, index) => (
            <motion.article key={group.title} className={"skill-card skill-" + group.color + (flippedSkill === index ? " is-flipped" : "")} role="button" tabIndex={0} aria-label={"Flip " + group.title + " planet card"} onClick={() => setFlippedSkill((current) => current === index ? null : index)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setFlippedSkill((current) => current === index ? null : index); } }} initial={{ opacity: 0, y: 70, rotateX: 18, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.28 }} transition={{ duration: 0.85, delay: index * 0.16, ease: [0.2, 0.75, 0.2, 1] }}>
              <div className="skill-card-inner">
                <div className="skill-card-face skill-card-front">
                  <span className="skill-label">{group.label}</span>
                  <div className="skill-planet-wrap"><div className="skill-planet"><span>{index === 0 ? "01" : index === 1 ? "02" : "03"}</span></div><i className="skill-orbit" /><i className="skill-moon" /></div>
                  <span className="skill-planet-name">{index === 0 ? "MERCURY" : index === 1 ? "JUPITER" : "NEPTUNE"}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((item, itemIndex) => <motion.span key={item} initial={{ opacity: 0, y: 14, filter: "blur(5px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.16 + itemIndex * 0.055 }}>{item}</motion.span>)}</div>
                  <span className="skill-card-index">{isGerman ? "ZUM WENDEN KLICKEN" : "CLICK TO EXPLORE"}</span>
                </div>
                <div className="skill-card-face skill-card-back">
                  <span className="skill-label">{index === 0 ? "MERCURY / PRECISION" : index === 1 ? "JUPITER / GROWTH" : "NEPTUNE / IMAGINATION"}</span>
                  <div className={"skill-back-planet skill-back-" + group.color}><span>{index === 0 ? "☿" : index === 1 ? "♃" : "♆"}</span></div>
                  <h3>{index === 0 ? (isGerman ? "Der Blick fürs Detail" : "The detail seeker") : index === 1 ? (isGerman ? "Die Wachstumskraft" : "The growth seeker") : (isGerman ? "Die kreative Entdeckerin" : "The curious explorer")}</h3>
                  <p>{index === 0 ? (isGerman ? "Du zerlegst komplexe Systeme in verständliche Teile. Präzision, Neugier und klare Interfaces sind deine natürliche Umlaufbahn." : "You like understanding how every part of a system connects. Precision, curiosity, and thoughtful interfaces are your natural orbit.") : index === 1 ? (isGerman ? "Du wächst durch anspruchsvolle Aufgaben — von Frontend-Architektur bis Open Source. Große Ziele, in praktische Schritte zerlegt." : "You grow through ambitious challenges — from frontend architecture to open source. Big goals, broken into practical steps.") : (isGerman ? "Du verbindest technische Logik mit visueller Vorstellungskraft und erkundest gern neue Felder — von Robotik bis Machine Learning." : "You connect engineering logic with visual imagination, and enjoy exploring new fields — from robotics to machine learning.")}</p>
                  <span className="skill-card-index">{isGerman ? "ZURÜCK ZUR VORDERSEITE" : "CLICK TO RETURN"}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="skills-note"><span className="note-line" /><p>{isGerman ? "Aktuell im Fokus:" : "Currently exploring:"} <b>Machine Learning · Node.js · System Design · Docker · Go</b></p><span className="note-line" /></div>
      </section>

      <section id="experience" className="experience-section section-pad">
        <div className="section-index">04 <span>— {isGerman ? "ERFAHRUNG" : "EXPERIENCE"}</span></div>
        <div className="experience-layout">
          <div className="experience-heading">
            <SectionEyebrow>{isGerman ? "WO ICH ETWAS BEWIRKT HABE" : "WHERE I'VE MADE AN IMPACT"}</SectionEyebrow>
            <h2>{isGerman ? <>Gemeinsam<br /><span className="text-gradient">mehr erreicht.</span></> : <>Built with<br /><span className="text-gradient">good people.</span></>}</h2>
            <p>{isGerman ? "Echte Produkte, echte Anforderungen und Teamarbeit, die Ergebnisse besser macht." : "Real products, real constraints, and the kind of teamwork that makes the work better."}</p>
          </div>
          <div className="experience-list">
            {experienceGroups.map((group, groupIndex) => {
              const monthOrder: Record<string, number> = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
              const periodStartValue = (period: string) => {
                const [month, year] = period.split(" ");
                return Number(year) * 12 + (monthOrder[month] ?? 0);
              };
              const starts = group.items.map((item) => item.period.split(" — ")[0]);
              const ends = group.items.map((item) => item.period.split(" — ")[1]);
              const earliest = starts.reduce((a, b) => periodStartValue(a) <= periodStartValue(b) ? a : b);
              const latest = ends.includes("PRESENT") ? "PRESENT" : ends.reduce((a, b) => periodStartValue(a) >= periodStartValue(b) ? a : b);
              const companyPeriod = earliest + " — " + latest;
              return (
                <motion.article key={group.company} className="experience-company" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: groupIndex * 0.12 }}>
                  <div className="experience-company-head">
                    <div className="experience-company-identity">
                      <span className="experience-company-mark" aria-hidden="true">{group.company.slice(0, 1)}</span>
                      <div><h3>{group.company}</h3><span>{isGerman ? (group.items.length > 1 ? "Mehrere Positionen" : "Position") : group.items.length > 1 ? group.items.length + " roles" : "Position"}</span></div>
                    </div>
                    <span className="experience-company-period">{companyPeriod}</span>
                  </div>
                  <div className="experience-roles">
                    {group.items.map((item) => (
                      <div className="experience-role" key={item.role}>
                        <span className="experience-role-node" aria-hidden="true" />
                        <div className="experience-role-content">
                          <div className="experience-role-heading">
                            <h4>{isGerman ? item.roleDE : item.role}</h4>
                            <span>{item.period}</span>
                          </div>
                          <p>{isGerman ? item.detailDE : item.detail}</p>
                          <div className="experience-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="education-section section-pad">
        <div className="section-index">05 <span>— {isGerman ? "AUSBILDUNG" : "EDUCATION"}</span></div>
        <div className="education-heading">
          <SectionEyebrow>{isGerman ? "DIE GRUNDLAGEN MEINER ARBEIT" : "THE FOUNDATION BEHIND MY WORK"}</SectionEyebrow>
          <h2>{isGerman ? <>Technik verstehen.<br /><span className="text-gradient">Neues entwickeln.</span></> : <>Grounded in engineering.<br /><span className="text-gradient">Always learning.</span></>}</h2>
        </div>
        <div className="education-list">
          <article className="education-item">
            <span className="education-period">SEP 2025 — FEB 2027</span>
            <div><h3>Shahid Beheshti University</h3><p>{isGerman ? "Master — Mikro-/Nanoelektronische Bauelemente" : "Master's Degree — Micro/Nanoelectronic Devices"}</p></div>
            <span className="education-level">M.SC.</span>
          </article>
          <article className="education-item">
            <span className="education-period">OCT 2020 — JAN 2025</span>
            <div><h3>Azad University (IAU)</h3><p>{isGerman ? "Bachelor — Elektrotechnik und Elektronik" : "Bachelor of Engineering — Electrical and Electronics Engineering"}</p></div>
            <span className="education-level">B.SC.</span>
          </article>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-grid" />
        <div className="contact-content">
          <SectionEyebrow>{isGerman ? "EINE GUTE IDEE IM KOPF?" : "HAVE SOMETHING GOOD IN MIND?"}</SectionEyebrow>
          <h2>{isGerman ? <>Lass uns<br /><span>loslegen.</span></> : <>Let's make<br /><span>it happen.</span></>}</h2>
          <p>{isGerman ? "Du hast ein Produkt, ein Team oder eine spannende Herausforderung? Schreib mir gerne." : "Have a product to build, a team to join, or an interesting problem to solve? My inbox is open."}</p>
          <a className="contact-button" href="mailto:fatemekharazmie@gmail.com">{isGerman ? "Gespräch beginnen" : "Start a conversation"} <ArrowUpRight size={18} /></a>
          <div className="contact-bottom">
            <a href="mailto:fatemekharazmie@gmail.com"><Mail size={15} /> fatemekharazmie@gmail.com</a>
            <div>{socials.slice(0, 2).map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17} /></a>)}</div>
          </div>
        </div>
        <div className="contact-stamp">LET'S<br />BUILD<br />SOMETHING<br /><b>REAL.</b></div>
      </section>

      <footer className="site-footer">
        <div className="footer-topline">
          <span>{isGerman ? "ENDE DER ÜBERTRAGUNG" : "END OF TRANSMISSION"}</span>
          <span><i /> {isGerman ? "WEITER AUF KURS" : "STILL EXPLORING"}</span>
        </div>
        <div className="footer-main">
          <div className="footer-copy">
            <a href="#home" className="footer-brand">FATEME KHARAZMI<span>✳</span></a>
            <p>{isGerman ? "Mit Neugier entwickelt. Mit Absicht gestaltet." : "Built with curiosity. Designed with intention."}</p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/faanid" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a>
            <a href="https://www.linkedin.com/in/fateme-kharazmi/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13} /></a>
            <a href="mailto:fatemekharazmie@gmail.com">EMAIL <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-flight" aria-hidden="true">
            <span className="footer-orbit footer-orbit-one" />
            <span className="footer-orbit footer-orbit-two" />
            <span className="footer-planet" />
            <div className="footer-astronaut"><SpacePilot /></div>
            <span className="footer-flight-label">EXPLORER_01 · FK</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fateme Kharazmi. All rights reserved.</span>
          <a href="#home">{isGerman ? "ZURÜCK NACH OBEN" : "BACK TO TOP"} ↑</a>
        </div>
      </footer>

    </main>
  );
}
