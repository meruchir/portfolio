import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    number: "01",
    name: "ASTRA AI",
    type: "AI · ENGINEERING PRODUCTIVITY",
    description:
      "Exploring practical AI workflows that help engineering teams turn complex operational knowledge into clearer, faster decisions.",
    tags: ["Applied AI", "Developer experience", "Workflow design"],
    accent: "violet",
  },
  {
    number: "02",
    name: "Performance Support Marketplace",
    type: "PLATFORM · PERFORMANCE ENGINEERING",
    description:
      "A platform concept for making performance expertise, reusable guidance, and engineering support easier to discover and apply.",
    tags: ["Platform thinking", "Performance", "Enablement"],
    accent: "lime",
  },
  {
    number: "03",
    name: "CTN & ATLAS",
    type: "SYSTEMS · TECHNICAL LEADERSHIP",
    description:
      "Selected work spanning systems engineering, cross-team technical direction, and the tools that make complex work more observable.",
    tags: ["Distributed systems", "Observability", "Technical strategy"],
    accent: "blue",
  },
];

const principles = [
  ["01", "Measure what matters", "Start with user and business outcomes. Use the right signals to find the real constraint."],
  ["02", "Make systems legible", "Turn complexity into shared understanding, clear ownership, and practical next steps."],
  ["03", "Multiply the team", "Build tools and practices that make great engineering repeatable across teams."],
];

export default function Home() {
  return (
    <main>
      <div className="site-shell">
        <header className="topbar">
          <a className="wordmark" href="#top" aria-label="Ruchir home"><span className="wordmark-mark">r.</span><span>RUCHIR</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#work">Selected work</a><a href="#approach">Approach</a><a href="#about">About</a>
          </nav>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> STAFF PERFORMANCE ENGINEER <span className="eyebrow-sep">/</span> TECHNICAL LEAD</div>
            <h1>I make complex<br />systems <span className="serif-accent">feel simple.</span></h1>
            <p className="hero-intro">I work at the intersection of performance, platforms, and people—helping teams build systems that are faster, more resilient, and easier to understand.</p>
            <div className="hero-actions"><Button asChild className="button-primary"><a href="#work">Explore selected work <ArrowDownRight size={16} /></a></Button><a className="text-link" href="#about">A little about me <ArrowRight size={15} /></a></div>
          </div>
          <div className="hero-visual" aria-label="Abstract systems performance visualization">
            <div className="visual-label top-label"><span>FIG. 01</span><span>SYSTEMS IN MOTION</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="visual-core"><span className="core-cross">+</span><span className="core-caption">SIGNAL<br />OVER NOISE</span></div>
            <div className="node node-a" /><div className="node node-b" /><div className="node node-c" /><div className="node node-d" />
            <div className="visual-coordinates">37°25&apos; N<br />122°08&apos; W</div>
            <div className="visual-label bottom-label"><span>PERFORMANCE</span><span>LATENCY ↓ &nbsp; CLARITY ↑</span></div>
          </div>
          <div className="hero-index"><span>01 — 04</span><span>SCROLL TO EXPLORE</span><div className="index-line" /></div>
        </section>

        <section className="signal-strip" aria-label="Areas of focus">
          <span>WHAT I WORK ON</span><div className="signal-items"><b>Performance engineering</b><i>✳</i><b>Distributed systems</b><i>✳</i><b>AI &amp; developer tools</b><i>✳</i><b>Technical leadership</b></div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-heading"><div><div className="eyebrow muted-eyebrow">A FEW THINGS I&apos;VE HELPED SHAPE</div><h2>Selected <span className="serif-accent">work.</span></h2></div><p>Complex challenges, made actionable. A selection of initiatives across engineering, AI, and systems.</p></div>
          <div className="project-list">{projects.map((project) => <article className={`project-card accent-${project.accent}`} key={project.number}>
            <div className="project-number">{project.number}</div><div className="project-content"><div className="eyebrow project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-graphic" aria-hidden="true"><div className="graphic-ring ring-one"/><div className="graphic-ring ring-two"/><div className="graphic-ring ring-three"/><div className="graphic-center">{project.number}</div></div><span className="project-arrow"><ArrowUpRight size={19}/></span>
          </article>)}</div>
          <p className="privacy-note"><span>↗</span> Work is described at a public-safe level. Details and internal measurements remain with the teams who own them.</p>
        </section>

        <section className="approach-section section-pad" id="approach"><div className="approach-top"><div><div className="eyebrow">HOW I THINK ABOUT THE WORK</div><h2>Good engineering<br />changes the <span className="serif-accent">trajectory.</span></h2></div><p className="approach-lede">Performance is a property of the whole system: its architecture, its feedback loops, and the people who operate it.</p></div>
          <div className="principles">{principles.map(([number, title, description]) => <article className="principle" key={number}><span className="principle-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="principle-mark">↗</span></article>)}</div>
        </section>

        <section className="about-section section-pad" id="about"><div className="about-orbit" aria-hidden="true"><div className="about-orbit-ring"/><div className="about-orbit-ring inner"/><div className="about-monogram">R<span>.</span></div><span className="orbit-label label-one">ENGINEERING</span><span className="orbit-label label-two">LEADERSHIP</span><span className="orbit-label label-three">LEARNING</span></div><div className="about-copy"><div className="eyebrow">THE PERSON BEHIND THE PROFILER</div><h2>Curious by nature.<br /><span className="serif-accent">Practical by design.</span></h2><p>I&apos;m a Staff Performance Engineer and technical lead focused on the places where engineering rigor meets real-world impact. I enjoy finding the hidden bottleneck, making the tradeoffs visible, and helping teams move forward with confidence.</p><p>Outside of work, I&apos;m pursuing graduate studies in computer science at Georgia Tech, with a focus on machine learning. The same curiosity drives both: understand how things work, then make them work better.</p><div className="about-links"><a href="https://www.linkedin.com/in/YOUR_LINKEDIN_HANDLE" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://github.com/YOUR_GITHUB_HANDLE" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a></div></div></section>

        <section className="education-band"><span className="eyebrow">ALWAYS A STUDENT</span><div className="education-main"><span className="education-icon">GT</span><div><h3>Georgia Institute of Technology</h3><p>Online M.S. in Computer Science <span>·</span> Machine Learning specialization</p></div></div><a href="https://omscs.gatech.edu/" target="_blank" rel="noreferrer" aria-label="Georgia Tech OMSCS"><ArrowUpRight size={18}/></a></section>

        <footer className="footer" id="contact"><div className="footer-top"><div><div className="eyebrow">HAVE A GOOD PROBLEM?</div><h2>Let&apos;s make it<br /><span className="serif-accent">perform.</span></h2></div><a className="footer-email" href="mailto:YOUR_EMAIL_HERE"><span><Mail size={16}/> Get in touch</span><ArrowUpRight size={18}/></a></div><div className="footer-bottom"><a className="wordmark" href="#top"><span className="wordmark-mark">r.</span><span>RUCHIR</span></a><span>Built with care, curiosity, and a healthy respect for p99.</span><span>© 2026 Ruchir</span></div></footer>
      </div>
    </main>
  );
}
