"use client";

import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2,
  Github, GraduationCap, Layers3, Mail, MapPin, Menu, MonitorSmartphone,
  Sparkles, Terminal, X, Zap
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollReveal } from "@/components/scroll-reveal";
import { GooeyToolbar } from "@/components/ui/gooey-toolbar";
import { PortfolioDock } from "@/components/portfolio-dock";

const projects = [
  {
    number: "01",
    name: "CodeBuddy AI",
    type: "AI-powered collaborative code editor",
    description: "A browser-based coding workspace that brings AI assistance into the editing flow. Includes Google sign-in, code generation and correction, autosave, and request-based editing handoff.",
    tags: ["Next.js", "React", "Gemini API", "Node.js"],
    link: "https://codebuddyai.vercel.app/",
    linkLabel: "Visit project",
    featured: true,
    accent: "violet",
  },
  {
    number: "02",
    name: "Career Path",
    type: "Career planning platform",
    description: "An AI-assisted career companion focused on resume creation and structured learning roadmaps.",
    tags: ["React", "AI", "Web application"],
    accent: "blue",
  },
  {
    number: "03",
    name: "Hibi Platform",
    type: "Human resource management",
    description: "An HRMS application with employee-focused workflows and modular management features.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    accent: "mint",
  },
  {
    number: "04",
    name: "Gitartha Tax",
    type: "Freelance website",
    description: "A website project built around presenting tax and professional services with a clear, approachable web experience.",
    tags: ["Web design", "Frontend"],
    accent: "orange",
  },
];

const skills = [
  { label: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { label: "Database & tools", items: ["MongoDB", "Git", "GitHub", "VS Code"] },
  { label: "Programming", items: ["Java", "HTML", "CSS"] },
];

const navItems = [
  ["About", "#about"], ["Work", "#work"], ["Skills", "#skills"],
  ["Experience", "#experience"], ["Contact", "#contact"],
] as const;

function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Vijay Ram home">
          <span className="brand-mark">V<span>.</span></span>
          <span className="brand-name">vijayram<span className="brand-muted">.dev</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
          <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={14} /></a>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}

function SectionHeading({ eyebrow, title, index }: { eyebrow: string; title: string; index: string }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2></div>
      <span className="section-index">{index} / 05</span>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <main id="home">
      <Navigation />
      <div className="page-shell">
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.div className="availability" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
                <span className="status-pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" />
              </motion.div>
              <motion.p className="hero-intro" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .12 }}>Hey, I&apos;m Vijay Ram Yathagiri</motion.p>
              <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7 }}>
                I build digital<br /><span className="gradient-text">experiences</span><br />that feel <span className="serif-word">right.</span>
              </motion.h1>
              <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .34 }}>
                Full stack developer who enjoys turning ideas into thoughtful, useful, and beautifully crafted web products.
              </motion.p>
              <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .46 }}>
                <a className="button-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a>
                <a className="button-quiet" href="https://github.com/vijayram77" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
              </motion.div>
              <div className="hero-meta"><span><MapPin size={14} /> India</span><span className="meta-separator" /><span><Code2 size={14} /> Full stack development</span></div>
            </div>
            <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .24, duration: .9, ease: [0.22, 1, .36, 1] }}>
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-glow" />
              <div className="art-card">
                <div className="art-card-top"><span className="art-kicker">CREATIVE DEVELOPER</span><span className="art-live"><span /> LIVE</span></div>
                <div className="art-monogram">V<span>R</span><i>.</i></div>
                <div className="art-card-bottom"><span>DESIGN × ENGINEERING</span><span>2026</span></div>
              </div>
              <div className="floating-chip chip-code"><Terminal size={15} /><span>const ideas = build();</span></div>
              <div className="floating-chip chip-spark"><Sparkles size={16} /><span>Made with intent</span></div>
              <div className="art-coordinate">16°59&apos; N<br />82°14&apos; E</div>
              <span className="art-index">FIG. 01 — PERSONAL SPACE</span>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
        </section>

        <section className="intro-strip" id="about">
          <ScrollReveal className="intro-label"><span className="eyebrow"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</span></ScrollReveal>
          <ScrollReveal className="intro-content" delay={.08}>
            <p>I&apos;m a developer with a curiosity for how things work and a soft spot for the details that make products memorable. I enjoy working across the stack — from shaping an interface to connecting the logic behind it.</p>
            <div className="intro-facts"><span><Sparkles size={15} /> Curious by default</span><span><Layers3 size={15} /> Full stack mindset</span><span><Zap size={15} /> Always learning</span></div>
          </ScrollReveal>
        </section>

        <section className="content-section" id="work">
          <SectionHeading eyebrow="SELECTED PROJECTS" title="Things I've built." index="01" />
          <div className="project-grid">
            {projects.map((project, index) => (
              <ScrollReveal key={project.number} className={`project-card project-${project.accent} ${project.featured ? "project-featured" : ""}`} delay={index * .06}>
                <div className="project-topline"><span>PROJECT / {project.number}</span><span className="project-shape">{project.featured ? <Sparkles size={17} /> : <ArrowUpRight size={16} />}</span></div>
                <div className="project-visual">
                  {project.featured ? <div className="code-window"><div className="window-bar"><i /><i /><i /><span>codebuddy / workspace</span></div><div className="code-lines"><span><b>01</b> <em>const</em> <strong>assistant</strong> = <i>new</i> <u>Gemini()</u>;</span><span><b>02</b> assistant.<strong>generate</strong>(<mark>&quot;make it useful&quot;</mark>);</span><span><b>03</b> <em>await</em> editor.<strong>save</strong>();</span><span className="code-cursor"><b>04</b> <i>▍</i></span></div><div className="code-badge"><Sparkles size={13} /> AI-ASSISTED WORKSPACE</div></div>
                    : <div className="abstract-visual"><div className="abstract-ring ring-a" /><div className="abstract-ring ring-b" /><div className="abstract-symbol">{project.number === "02" ? <GraduationCap size={42} /> : project.number === "03" ? <Layers3 size={42} /> : <BriefcaseBusiness size={42} />}</div><span>{project.type.toUpperCase()}</span></div>}
                </div>
                <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p>
                  <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={15} /></a>}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title="Tools of the trade." index="02" />
          <div className="skills-layout">
            <ScrollReveal className="skills-statement"><span className="skills-big-icon"><Code2 size={27} /></span><h3>The right tool<br />for the <span className="gradient-text">right job.</span></h3><p>I like choosing tools that make the product simpler to build, easier to maintain, and better to use.</p></ScrollReveal>
            <div className="skill-groups">{skills.map((group, i) => <ScrollReveal key={group.label} className="skill-group" delay={i * .06}><div className="skill-group-head"><span>0{i + 1}</span><h4>{group.label}</h4></div><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></ScrollReveal>)}</div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <SectionHeading eyebrow="THE JOURNEY SO FAR" title="Learning by building." index="03" />
          <div className="timeline">
            <ScrollReveal className="timeline-item"><div className="timeline-date">JUL — OCT 2025</div><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="timeline-content"><span className="timeline-label">INTERNSHIP</span><h3>Developer Intern <span>· Technical Hub</span></h3><p>Worked on full-stack application features, HRMS modules, REST APIs, and multi-tenant organization theme customization.</p><div className="tag-list"><span>Next.js</span><span>React</span><span>Node.js</span><span>MongoDB</span><span>Tailwind CSS</span></div></div></ScrollReveal>
            <ScrollReveal className="timeline-item" delay={.08}><div className="timeline-date">2022 — 2026</div><div className="timeline-marker"><GraduationCap size={18} /></div><div className="timeline-content"><span className="timeline-label">EDUCATION</span><h3>B.Tech, Electronics & Communication</h3><p>Aditya College of Engineering and Technology · Surampalem</p><div className="education-score"><span>CGPA</span><strong>7.75<span> / 10</span></strong></div></div></ScrollReveal>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <ScrollReveal className="contact-inner">
            <span className="eyebrow"><span className="eyebrow-dot" /> HAVE A PROJECT IN MIND?</span>
            <h2>Let&apos;s make<br /><span className="gradient-text">something good.</span></h2>
            <p>I&apos;m always interested in meaningful projects, new ideas, and conversations with people who love building things.</p>
            <div className="contact-actions"><a className="button-primary" href="https://github.com/vijayram77" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={16} /></a><a className="button-quiet" href="https://codebuddyai.vercel.app/" target="_blank" rel="noreferrer">See CodeBuddy AI <ArrowUpRight size={15} /></a></div>
          </ScrollReveal>
          <div className="contact-decoration"><span>LET&apos;S<br />BUILD.</span><ArrowUpRight size={32} /></div>
        </section>

        <div className="contact-toolbar"><span className="eyebrow">QUICK LINKS</span><GooeyToolbar variant="peel" showVariantToggle={false} /></div>
        <PortfolioDock />
        <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">V<span>.</span></span><span className="brand-name">vijayram<span className="brand-muted">.dev</span></span></a><span>Designed & built with care · 2026</span><a href="#home">Back to top ↑</a></footer>
      </div>
    </main>
  );
}
