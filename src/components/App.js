import React from 'react';
import '../App.css';
import { NAV_LINKS, HERO, PROJECTS, FOOTER } from './data';

// ── Nav ──────────────────────────────────────
function Nav() {
  return (
    <nav className="nav">
      <span className="nav__logo">{FOOTER.name}</span>
      <ul className="nav__links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────
function Hero() {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="about">
      <p className="hero__eyebrow">{HERO.eyebrow}</p>
      <h1 className="hero__title">
        {HERO.titleLine1}
        <br />
        {HERO.titleLine2}{' '}
        <em className="hero__title--accent">{HERO.titleAccent}</em>
      </h1>
      <p className="hero__tagline">{HERO.tagline}</p>
      <div className="hero__cta-row">
        <button className="btn-primary" onClick={scrollToWork}>
          {HERO.ctaPrimary} ↗
        </button>
        <button className="btn-ghost" onClick={scrollToContact}>
          {HERO.ctaSecondary}
        </button>
      </div>
    </section>
  );
}

// ── Project Card ──────────────────────────────
function ProjectCard({ tag, name, desc, link }) {
  return (
    <a
      className="project-card"
      href={link}
      target="_blank"
      rel="noreferrer"
    >
      <span className="project-card__tag">{tag}</span>
      <h2 className="project-card__name">{name}</h2>
      <p className="project-card__desc">{desc}</p>
      <span className="project-card__arrow">
        <i className="ti ti-arrow-up-right" aria-hidden="true" />
      </span>
    </a>
  );
}

// ── Projects Section ──────────────────────────
function Projects() {
  return (
    <section className="section" id="work">
      <div className="section__label">Selected projects</div>
      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────
function Footer() {
  return (
    <footer className="footer" id="contact">
      <span className="footer__name">
        {FOOTER.name} © {FOOTER.year}
      </span>
      <div className="footer__right">
        <span className="footer__available">
          <span className="status-dot" />
          {FOOTER.availableText}
        </span>
        <div className="footer__links">
          {FOOTER.links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────
export default function App() {
  return (
    <div className="portfolio">
      <Nav />
      <Hero />
      <Projects />
      <Footer />
    </div>
  );
}