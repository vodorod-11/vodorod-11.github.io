export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label="Nenko Ivanov — back to top">
          <span className="mark" aria-hidden="true">
            NI
          </span>
          <span className="brand-text">
            Nenko Ivanov<small>Platform Engineer · Sofia</small>
          </span>
        </a>
        <nav className="links" aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
