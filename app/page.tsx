import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  ChartNoAxesCombined,
  Code2,
  Database,
  Github,
  Linkedin,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const focusAreas = [
  { icon: Radar, title: "Observability & diagnosis", body: "Bring signals together to understand what a system is doing and where to look next." },
  { icon: Database, title: "Performance engineering", body: "Find constraints across application, database, and infrastructure layers." },
  { icon: UsersRound, title: "Technical leadership", body: "Give teams a clear path through complex, high-pressure engineering work." },
];

const playbook = [
  ["01", "Stabilize & listen", "Clarify the user impact, scope, and immediate priorities before changing the system."],
  ["02", "Follow the signal", "Combine telemetry, code paths, and system behavior to test the most useful hypotheses."],
  ["03", "Align on the fix", "Bring the right engineers together and make tradeoffs and ownership clear."],
  ["04", "Make learning last", "Turn findings into durable guidance, better tooling, and stronger engineering habits."],
];

const impact = [
  { icon: ShieldCheck, label: "RELIABILITY", title: "Restore confidence under pressure", body: "Lead cross-functional investigations that bring customer impact and system health back into focus." },
  { icon: Braces, label: "ENGINEERING TOOLS", title: "Make expertise easier to apply", body: "Shape practical tools and shared guidance that help engineers diagnose issues and move work forward." },
  { icon: Network, label: "TECHNICAL LEADERSHIP", title: "Help teams solve the whole problem", body: "Connect application behavior, data, and infrastructure so improvements hold up in real conditions." },
];

const projects = [
  { code: "A", label: "AI · ENGINEERING PRODUCTIVITY", title: "ASTRA AI", body: "Exploring practical AI workflows that make engineering knowledge easier to find, apply, and improve.", tone: "violet" },
  { code: "P", label: "PLATFORM · PERFORMANCE", title: "Performance Support Marketplace", body: "A concept for connecting engineers with reusable performance guidance and expertise when it matters.", tone: "cyan" },
  { code: "S", label: "SYSTEMS · OPERATIONS", title: "CTN & ATLAS", body: "Selected systems work focused on clearer operational insight and more repeatable engineering workflows.", tone: "blue" },
];

const career = [
  { dates: "2021 — PRESENT", role: "Staff Performance Engineer", company: "ServiceNow", location: "United States · Global teams", details: "Technical leadership across performance, reliability, customer escalations, and engineering enablement." },
  { dates: "2013 — 2021", role: "Software & Performance Engineering", company: "Tata Consultancy Services", location: "India · United States", details: "Progressive engineering roles spanning software delivery, enterprise performance, and platform modernization." },
];

const toolkit = [
  { icon: ChartNoAxesCombined, title: "Observability", items: ["Metrics, logs & traces", "Dashboards & alerting", "Root cause analysis"] },
  { icon: Database, title: "Performance", items: ["Load & capacity testing", "Database performance", "JVM & runtime analysis"] },
  { icon: Code2, title: "Engineering", items: ["Java & SQL", "Scripting & automation", "Linux & distributed systems"] },
];

export default function Home() {
  return (
    <main>
      <div className="page-glow page-glow-one" aria-hidden="true" />
      <div className="page-glow page-glow-two" aria-hidden="true" />
      <div className="site-shell" id="top">
        <header className="topbar">
          <a className="brand" href="#top" aria-label="Ruchir Verma home"><span className="brand-mark">RV</span><span>RUCHIR VERMA</span></a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#focus">Focus</a><a href="#playbook">Playbook</a><a href="#impact">Impact</a><a href="#journey">Journey</a><a href="#toolkit">Toolkit</a>
          </nav>
          <a className="nav-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
        </header>

        <section className="hero" id="overview">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" /> PERFORMANCE &amp; RELIABILITY LEADER</div>
            <h1>Safeguarding performance when <span>every millisecond shapes trust.</span></h1>
            <p className="hero-lede">I bring observability, systems thinking, and steady technical leadership to the moments when performance matters most.</p>
            <div className="hero-actions">
              <Button asChild className="btn-primary"><a href="#contact">Partner with me <ArrowUpRight size={16} /></a></Button>
              <a className="btn-secondary" href="https://www.linkedin.com/in/ruchirverma11/" target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-proof"><div><strong>Performance</strong><span>engineering</span></div><i /><div><strong>Reliability</strong><span>leadership</span></div><i /><div><strong>Global</strong><span>collaboration</span></div></div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-frame"><Image src="/images/ruchir-verma.jpeg" alt="Ruchir Verma" fill priority sizes="(max-width: 760px) 80vw, 40vw" /></div>
            <div className="portrait-note"><span className="note-dot" /><span>PERFORMANCE · PEOPLE · SYSTEMS</span></div>
            <div className="floating-card"><div className="floating-icon"><Sparkles size={17} /></div><div><strong>Signal to outcome</strong><span>Clarity in complex systems</span></div></div>
            <div className="hero-coordinate">ENGINEERING<br />WITH INTENT <ArrowDownRight size={18} /></div>
          </div>
          <a className="scroll-cue" href="#focus"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="focus-section section-block" id="focus">
          <div className="section-heading"><div><span className="eyebrow">WHERE I MAKE A DIFFERENCE</span><h2>Calm in the complex.<br /><em>Clear on what matters.</em></h2></div><p>I help teams connect the technical details to a practical path forward—for the system and the people who depend on it.</p></div>
          <div className="focus-grid">{focusAreas.map(({ icon: Icon, title, body }, index) => <article className="focus-card glass-card" key={title}><div className="card-topline"><span>0{index + 1}</span><Icon size={19} /></div><h3>{title}</h3><p>{body}</p><span className="card-orb" aria-hidden="true" /></article>)}</div>
        </section>

        <section className="playbook-section section-block" id="playbook">
          <div className="section-heading centered"><span className="eyebrow">A PRACTICAL RESPONSE PLAYBOOK</span><h2>From first signal<br />to <em>steady state.</em></h2><p>A repeatable way to move through ambiguity without losing sight of the customer or the system.</p></div>
          <div className="playbook-grid">{playbook.map(([number, title, body]) => <article className="playbook-step" key={number}><span className="step-number">{number}</span><div className="step-line" /><h3>{title}</h3><p>{body}</p></article>)}</div>
        </section>

        <section className="impact-section section-block" id="impact">
          <div className="section-heading"><div><span className="eyebrow">IMPACT, AT A GLANCE</span><h2>Better systems.<br /><em>Stronger teams.</em></h2></div><p>My work is about more than a single fix: it’s about helping engineering teams build confidence and sustain the gains.</p></div>
          <div className="impact-grid">{impact.map(({ icon: Icon, label, title, body }) => <article className="impact-card glass-card" key={label}><div className="impact-icon"><Icon size={19} /></div><span className="eyebrow">{label}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
          <div className="projects-heading"><span className="eyebrow">SELECTED INITIATIVES</span><span>Engineering ideas, made useful <ArrowRight size={14} /></span></div>
          <div className="projects-grid">{projects.map((project) => <article className={`project-card project-${project.tone}`} key={project.code}><div className="project-art"><div className="project-art-ring ring-a"/><div className="project-art-ring ring-b"/><div className="project-art-core">{project.code}</div><span className="project-art-cross">+</span></div><div className="eyebrow">{project.label}</div><h3>{project.title}</h3><p>{project.body}</p><span className="project-link-mark"><ArrowUpRight size={16} /></span></article>)}</div>
          <p className="safe-copy"><ShieldCheck size={14} /> Project summaries stay high-level while you review details for public sharing.</p>
        </section>

        <section className="journey-section section-block" id="journey">
          <div className="section-heading"><div><span className="eyebrow">CAREER JOURNEY</span><h2>A career built around<br /><em>how systems behave.</em></h2></div><p>From hands-on performance work to guiding teams through complex engineering challenges.</p></div>
          <div className="timeline">{career.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-rail"><span className="timeline-dot" /><span className="timeline-line" /></div><div className="timeline-dates">{item.dates}</div><div className="timeline-content"><span className="timeline-index">0{index + 1}</span><h3>{item.role}</h3><div className="timeline-company">{item.company}<span> · </span>{item.location}</div><p>{item.details}</p></div></article>)}</div>
        </section>

        <section className="toolkit-section section-block" id="toolkit">
          <div className="section-heading centered"><span className="eyebrow">TOOLS ARE ONLY PART OF THE STORY</span><h2>Fluent across the <em>stack.</em></h2><p>A practical toolkit for seeing the whole system, finding constraints, and helping teams act.</p></div>
          <div className="toolkit-grid">{toolkit.map(({ icon: Icon, title, items }) => <article className="toolkit-card glass-card" key={title}><div className="toolkit-icon"><Icon size={18} /></div><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
          <div className="education-card"><div className="education-seal">GT</div><div><span className="eyebrow">ALWAYS LEARNING</span><h3>Georgia Institute of Technology</h3><p>Online M.S. in Computer Science · Machine Learning</p></div><a href="https://omscs.gatech.edu/" target="_blank" rel="noreferrer" aria-label="Georgia Tech OMSCS"><ArrowUpRight size={18} /></a></div>
        </section>

        <section className="principles-band"><div className="principles-title"><span className="eyebrow">HOW I LEAD</span><h2>Good engineering<br /><em>is a team sport.</em></h2></div><div className="principle-list"><div><span>01</span><p><strong>Make data human.</strong> Turn telemetry into a story people can act on.</p></div><div><span>02</span><p><strong>Design for flow.</strong> Build performance into the way teams deliver.</p></div><div><span>03</span><p><strong>Learn out loud.</strong> Use hard problems to strengthen systems and teams.</p></div></div></section>

        <footer className="footer" id="contact"><div className="footer-card"><div className="footer-copy"><span className="eyebrow">LET&apos;S BUILD WHAT&apos;S NEXT</span><h2>Need a guide through<br />your next <em>challenge?</em></h2><p>Let&apos;s talk about performance, reliability, and helping engineering teams do their best work.</p></div><a className="footer-contact" href="https://www.linkedin.com/in/ruchirverma11/" target="_blank" rel="noreferrer"><span><Linkedin size={17} /> Start a conversation</span><ArrowUpRight size={19} /></a></div><div className="footer-bottom"><a className="brand" href="#top"><span className="brand-mark">RV</span><span>RUCHIR VERMA</span></a><span>Performance · Reliability · Engineering leadership</span><div className="social-links"><a href="https://www.linkedin.com/in/ruchirverma11/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a><a href="https://github.com/meruchir" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a></div><span>© 2026 Ruchir Verma</span></div></footer>
      </div>
    </main>
  );
}
