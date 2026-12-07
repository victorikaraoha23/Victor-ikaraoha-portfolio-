import { profile, skillGroups } from "@/data/profile";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((project) => project.featured);

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="wordmark" href="#home" aria-label="Victor Ikaraoha home">VI<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#skills">Skills</a>
          <a className="nav-contact" href={"mailto:" + profile.email}>Get in touch <Arrow /></a>
        </nav>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {profile.availability}</p>
          <h1>Building useful<br /><em>things with code.</em></h1>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
            <a className="text-link" href={"mailto:" + profile.email}>Let’s talk <Arrow /></a>
          </div>
        </div>
        <div className="hero-aside" aria-label="Personal monogram">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-monogram">V<span>I</span></div>
          <p className="aside-caption">Curiosity → Ideas → Systems → Products</p>
        </div>
        <div className="hero-footer"><span>SOFTWARE DEVELOPER & BUILDER</span><span>{profile.location}</span><a href={profile.links.github} target="_blank" rel="noreferrer">GITHUB <Arrow /></a></div>
      </section>

      <section className="section shell" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">SELECTED WORK</p><h2>Things I’m building<span>.</span></h2></div>
          <p className="section-note">A selection of products, experiments, and systems shaped by curiosity and a bias toward building.</p>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
              <div className="project-topline"><span>0{index + 1} / 0{featuredProjects.length}</span><span>{project.status}</span></div>
              <div className="project-art" aria-hidden="true"><span>{project.name.split(" ").map((part) => part[0]).join("").slice(0, 3)}</span><i>↗</i></div>
              <p className="project-category">{project.category}</p>
              <div className="project-title-row"><h3>{project.name}</h3><Arrow /></div>
              <p className="project-description">{project.description}</p>
            </a>
          ))}
        </div>
        <a className="text-link all-projects" href={profile.links.github} target="_blank" rel="noreferrer">Explore more on GitHub <Arrow /></a>
      </section>

      <section className="about-section" id="about">
        <div className="shell about-grid">
          <div><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Engineer by training.<br /><em>Builder by nature.</em></h2></div>
          <div className="about-copy">
            <p>I’m {profile.shortName}, a software developer interested in the intersection of software engineering, AI, automation, and product building.</p>
            <p>I enjoy taking ideas from an early sketch to working systems—learning the underlying technology, making deliberate trade-offs, and improving through shipping.</p>
            <div className="education"><span>EDUCATION</span><strong>{profile.education.institution}</strong><small>{profile.education.program} · Expected {profile.education.expectedGraduation}</small></div>
          </div>
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-heading"><div><p className="eyebrow">TOOLS & TECHNOLOGIES</p><h2>What I work with<span>.</span></h2></div><p className="section-note">A growing toolkit for designing, building, and shipping software.</p></div>
        <div className="skills-grid">
          {skillGroups.map((group) => <div className="skill-group" key={group.name}><h3>{group.name}</h3><div>{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></div>)}
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-main"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s build something<br /><em>worth putting into the world.</em></h2><a className="button button-light" href={"mailto:" + profile.email}>Start a conversation <Arrow /></a></div>
        <div className="shell footer-bottom"><span>© 2026 {profile.shortName}</span><div><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><a href={profile.links.x} target="_blank" rel="noreferrer">X <Arrow /></a><a href={"mailto:" + profile.email}>Email <Arrow /></a></div><span>BUILT WITH INTENTION.</span></div>
      </footer>
    </main>
  );
}
