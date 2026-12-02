import React, { useEffect, useMemo, useState } from 'react';
import './styles/site.css';
import picture from './images/profile.png';
import PdfModal from './components/PdfModal';
import Links from './components/Links';
import CommandPalette, { Command } from './components/CommandPalette';
import {
  RESUME_PDF, profile, stats, projects, experiences, research, skillGroups, Project, Experience as Exp,
} from './data/content';
import { useActiveSection } from './hooks';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
const SECTION_IDS = SECTIONS.map(s => s.id);
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const pad = (n: number) => String(n).padStart(2, '0');

function Topbar({ onPalette, onResume }: { onPalette: () => void; onResume: () => void }) {
  const active = useActiveSection(SECTION_IDS);
  return (
    <header className="top">
      <div className="top__inner">
        <button className="logo" onClick={() => go('about')} aria-label="Back to top">Paul Edelman</button>
        <nav className="top__nav">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => go(s.id)} className={active === s.id ? 'is-active' : ''}>{s.label}</button>
          ))}
        </nav>
        <div className="top__actions">
          <Links size={18} />
          <button className="kbtn" onClick={onPalette} aria-label="Open search">Search <kbd>Ctrl K</kbd></button>
          <button className="btn btn--ink" onClick={onResume}>Resume</button>
        </div>
      </div>
    </header>
  );
}

function About({ onResume }: { onResume: () => void }) {
  return (
    <section id="about" className="about">
      <div className="hero">
        <div className="hero__text">
          <h1>Paul Edelman</h1>
          <p className="hero__lead">I build the layer under the framework: consensus, containers, and data pipelines.</p>
          <p className="hero__body">{profile.intro}</p>
          <div className="row">
            <button className="btn btn--ink" onClick={() => go('projects')}>See projects</button>
            <button className="btn btn--line" onClick={onResume}>View resume</button>
          </div>
        </div>
        <figure className="hero__photo">
          <img src={picture} alt={profile.name} />
          <figcaption>{profile.location} · {profile.school}</figcaption>
        </figure>
      </div>

      <dl className="stats">
        {stats.map(s => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd className="stat__num">{s.prefix}{s.value}<span>{s.suffix}</span></dd>
            <dd className="stat__src">{s.source}</dd>
          </div>
        ))}
      </dl>

      <dl className="facts">
        <div>
          <dt>Education</dt>
          <dd><strong>University of Delaware.</strong> B.S. Computer Science, B.A. Applied Mathematics. Honors, 3.7 GPA, graduating May 2027.</dd>
        </div>
        <div>
          <dt>Currently building</dt>
          <dd>
            <strong>Ticker</strong>, Raft consensus from scratch in Go.{' '}
            <a className="link" href={projects[0].link} target="_blank" rel="noreferrer">Repository ↗</a>
          </dd>
        </div>
        <div>
          <dt>Award</dt>
          <dd><strong>2nd place, HenHacks</strong>, for FootPrint, a spending-to-carbon tracker built on Plaid.</dd>
        </div>
      </dl>
    </section>
  );
}

function FeaturedRow({ p, n, hl }: { p: Project; n: number; hl: string | null }) {
  const dim = !!hl && !p.skills.includes(hl);
  return (
    <li className={`feat ${dim ? 'is-dim' : ''}`}>
      <span className="feat__num">{pad(n)}</span>
      <div className="feat__name">
        <h3><a href={p.link} target="_blank" rel="noreferrer">{p.name}</a></h3>
        <p className="feat__blurb">{p.blurb}</p>
        {(p.award || p.metric) && <p className="feat__note">{p.award ?? p.metric}</p>}
      </div>
      <div className="feat__body">
        <p>{p.description}</p>
        {p.metrics && <p className="feat__metrics">{p.metrics}</p>}
        <p className="tags">{p.skills.map(s => <span key={s} className={hl === s ? 'is-on' : ''}>{s}</span>)}</p>
        <a className="link" href={p.link} target="_blank" rel="noreferrer">View repository ↗</a>
      </div>
    </li>
  );
}

function OtherRow({ p, hl }: { p: Project; hl: string | null }) {
  const dim = !!hl && !p.skills.includes(hl);
  return (
    <li className={`other ${dim ? 'is-dim' : ''}`}>
      <div>
        <h3><a href={p.link} target="_blank" rel="noreferrer">{p.name} ↗</a></h3>
        <p className="other__blurb">{p.blurb}{p.award && <> · <strong>{p.award}</strong></>}</p>
      </div>
      <p className="other__desc">{p.description}</p>
      <p className="tags">{p.skills.map(s => <span key={s} className={hl === s ? 'is-on' : ''}>{s}</span>)}</p>
    </li>
  );
}

function Projects() {
  const allSkills = useMemo(() => Array.from(new Set(projects.flatMap(p => p.skills))).sort(), []);
  const [hl, setHl] = useState<string | null>(null);
  const featured = projects.filter(p => p.featured);
  const others = projects.filter(p => !p.featured);
  return (
    <section id="projects" className="sec sec--projects">
      <header className="sec__head">
        <h2>Projects</h2>
        <p>Systems work first. Pick a skill to see which projects use it.</p>
      </header>
      <div className="filter" role="group" aria-label="Filter projects by skill">
        {allSkills.map(s => (
          <button key={s} onClick={() => setHl(h => (h === s ? null : s))} className={hl === s ? 'is-on' : ''} aria-pressed={hl === s}>{s}</button>
        ))}
        {hl && <button className="filter__clear" onClick={() => setHl(null)}>Clear</button>}
      </div>
      <ol className="feats">
        {featured.map((p, i) => <FeaturedRow key={p.name} p={p} n={i + 1} hl={hl} />)}
      </ol>
      <h3 className="others__title">Other projects</h3>
      <ul className="others">
        {others.map(p => <OtherRow key={p.name} p={p} hl={hl} />)}
      </ul>
    </section>
  );
}

const SHOWN = 2;

function Role({ e, onPdf }: { e: Exp; onPdf: () => void }) {
  const [open, setOpen] = useState(false);
  const extra = e.bullets.length - SHOWN;
  const shown = open ? e.bullets : e.bullets.slice(0, SHOWN);
  return (
    <li className="role">
      <p className="role__date">{e.dates}<span>{e.place}</span></p>
      <div className="role__body">
        <h3><strong>{e.org}</strong> {e.role}</h3>
        <p className="role__win">
          {e.highlight}
          {e.pdf && <> <button className="link" onClick={onPdf}>Read abstract</button></>}
          {e.links && !e.pdf && e.links.map(l => <React.Fragment key={l.href}> <a className="link" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></React.Fragment>)}
        </p>
        <ul>{shown.map((b, i) => <li key={i}>{b}</li>)}</ul>
        {extra > 0 && (
          <button className="role__more" onClick={() => setOpen(o => !o)} aria-expanded={open}>
            {open ? 'Show less' : `Show ${extra} more`}
          </button>
        )}
      </div>
    </li>
  );
}

function Experience({ onPdf }: { onPdf: () => void }) {
  return (
    <section id="experience" className="sec sec--experience">
      <header className="sec__head">
        <h2>Experience</h2>
        <p>Newest first.</p>
      </header>
      <ol className="roles">
        {experiences.map(e => <Role key={e.id} e={e} onPdf={onPdf} />)}
      </ol>
      <div className="skills">
        <h3>Skills</h3>
        <dl>
          {skillGroups.map(g => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact({ onResume }: { onResume: () => void }) {
  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <h2>Looking for my next role.</h2>
        <p className="contact__sub">
          I graduate in May 2027. I'm interested in distributed systems, infrastructure, and backend engineering.
          Resume and links below.
        </p>
        <div className="row">
          <button className="btn btn--paper" onClick={onResume}>View resume</button>
          <a className="btn btn--line" href={profile.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
        </div>
        <Links variant="text" />
      </div>
    </section>
  );
}

export default function App() {
  const [modal, setModal] = useState<'resume' | 'research' | null>(null);
  const [palette, setPalette] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const commands: Command[] = useMemo(() => [
    ...SECTIONS.map(s => ({ id: s.id, label: s.label, hint: 'section', run: () => go(s.id) })),
    { id: 'resume', label: 'Open resume', hint: 'PDF', run: () => setModal('resume') },
    ...projects.map(p => ({ id: p.name, label: p.name, hint: `project · ${p.blurb}`, run: () => window.open(p.link, '_blank') })),
    { id: 'gh', label: 'GitHub', hint: 'link', run: () => window.open(profile.links.github, '_blank') },
    { id: 'li', label: 'LinkedIn', hint: 'link', run: () => window.open(profile.links.linkedin, '_blank') },
    { id: 'lc', label: 'LeetCode', hint: 'link', run: () => window.open(profile.links.leetcode, '_blank') },
    { id: 'research', label: 'DSU research abstract', hint: 'PDF', run: () => setModal('research') },
  ], []);

  return (
    <div className="app">
      <Topbar onPalette={() => setPalette(true)} onResume={() => setModal('resume')} />
      <main>
        <About onResume={() => setModal('resume')} />
        <Projects />
        <Experience onPdf={() => setModal('research')} />
      </main>
      <Contact onResume={() => setModal('resume')} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} commands={commands} />
      <PdfModal open={modal === 'resume'} onClose={() => setModal(null)} title="Paul Edelman, Resume" subtitle="Dec 2026" src={RESUME_PDF} downloadName="Edelman Resume.pdf" />
      <PdfModal open={modal === 'research'} onClose={() => setModal(null)} title={research.title} subtitle="Delaware State University · 2022 – 2023" src={research.pdf} downloadName="Edelman - Air-quality Maps Abstract.pdf" />
    </div>
  );
}
