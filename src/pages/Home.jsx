import { useEffect, useRef } from "react";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import "../App.css";

const featuredProjects = projects.slice(0, 3);

const previewTechnologies = [
  ...new Set(featuredProjects.flatMap((project) => project.stack)),
].slice(0, 7);

function Home() {
  const homeRef = useRef(null);

  useEffect(() => {
    homeRef.current?.classList.add("home-reveal-ready");

    const revealItems = homeRef.current?.querySelectorAll(".home-reveal");
    if (!revealItems) return undefined;

    const showAll = () =>
      revealItems.forEach((item) => item.classList.add("is-visible"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      showAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page" ref={homeRef}>
      {/* HERO SECTION */}
      <section className="hero" id="home" aria-labelledby="home-title">
        <div className="hero-copy home-reveal">
          <p className="hero-kicker">Driven to solve. Inspired to build.</p>

          <p className="hero-name">Lisa Lakisha</p>

          <p className="hero-role">
            Software Engineer | Full-Stack Development
          </p>

          <h1 id="home-title">Engineering ideas into experiences.</h1>

          <p className="hero-description">
            I build with curiosity,{" "}
            <span className="hero-emphasis">engineer with intention</span>, and
            believe the best digital experiences make complex things feel
            effortless. From shaping ideas to developing functional solutions,
            I&apos;m drawn to making technology both powerful and human.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="explore-btn">
              Explore My Work ↗
            </Link>

            <Link to="/contact" className="connect-btn hero-connect-btn">
              Let&apos;s Connect →
            </Link>
          </div>

          <a
            className="home-github-link"
            href="https://github.com/khishaplays"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
          >
            <Code2 size={17} aria-hidden="true" />
            GitHub
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        {/* GRADUATION PHOTO — RIGHT SIDE */}
        <div className="hero-visual home-reveal">
          <img
            className="hero-portrait"
            src="/images/Graduation%20Pic.png"
            alt="Lisa Lakisha in her graduation gown"
          />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section
        className="home-section home-featured"
        aria-labelledby="home-featured-title"
      >
        <div className="home-section-heading home-reveal">
          <div>
            <p className="home-section-eyebrow">SELECTED WORK / 01</p>
            <h2 id="home-featured-title">On the workbench</h2>
          </div>

          <Link className="home-section-link" to="/projects">
            Explore all projects
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="home-project-grid">
          {featuredProjects.map((project) => (
            <article className="home-project-card home-reveal" key={project.id}>
              <div className="home-project-meta">
                <span>{project.number}</span>
                <span>{project.status}</span>
              </div>

              <h3>
                <Link to="/projects">{project.name}</Link>
              </h3>

              <p>{project.description}</p>

              <div
                className="home-project-tags"
                aria-label={`${project.name} technologies`}
              >
                {project.stack.slice(0, 4).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="home-project-repository"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} repository on GitHub`}
              >
                View repository
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY PREVIEW */}
      <section
        className="home-section home-toolkit"
        aria-labelledby="home-toolkit-title"
      >
        <div className="home-toolkit-copy home-reveal">
          <p className="home-section-eyebrow">TOOLS & TECHNOLOGIES / 02</p>

          <h2 id="home-toolkit-title">A toolkit shaped by the work.</h2>

          <p>
            Technologies represented across the projects and engineering
            practice in this portfolio.
          </p>
        </div>

        <div className="home-toolkit-preview home-reveal">
          <ul className="home-technology-list" aria-label="Technology preview">
            {previewTechnologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          <Link className="home-section-link" to="/skills">
            Explore the Toolkit
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
