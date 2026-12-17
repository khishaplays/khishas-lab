import { useRef, useState } from "react";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import useScrollReveal from "../hooks/useScrollReveal";
import JourneySection from "./JourneySection";
import ToolkitSection from "./ToolkitSection";
import "../App.css";

function Home() {
  const homeRef = useRef(null);
  const [journeyFilterRevision, setJourneyFilterRevision] = useState(0);
  useScrollReveal(homeRef, journeyFilterRevision);

  return (
    <div className="home-page" ref={homeRef}>
      {/* HERO SECTION */}
      <section className="hero" id="home" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="hero-kicker home-reveal">
            Driven to solve. Inspired to build.
          </p>

          <p className="hero-name home-reveal">Lisa Lakisha</p>

          <p className="hero-role home-reveal">
            Software Engineer | Full-Stack Development
          </p>

          <h1 className="home-reveal" id="home-title">
            Engineering ideas into experiences.
          </h1>

          <p className="hero-description home-reveal">
            I build with curiosity,{" "}
            <span className="hero-emphasis">engineer with intention</span>, and
            believe the best digital experiences make complex things feel
            effortless. From shaping ideas to developing functional solutions,
            I&apos;m drawn to making technology both powerful and human. I&apos;m
            a Software Engineering graduate open to internships and junior
            software engineering opportunities.
          </p>

          <div className="hero-actions home-reveal">
            <Link to="/projects" className="explore-btn">
              Explore My Work ↗
            </Link>

            <Link to="/contact" className="connect-btn hero-connect-btn">
              Let&apos;s Connect →
            </Link>
          </div>

          <a
            className="home-github-link home-reveal"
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

      <section
        className="home-section home-mind-section"
        aria-labelledby="mind-title"
      >
        <div className="home-section-heading home-reveal">
          <div>
            <p className="home-section-eyebrow">ABOUT / 01</p>
            <h2 id="mind-title">The Mind Behind the Code</h2>
          </div>
        </div>

        <div className="home-mind-copy home-reveal">
          <p>
            I&apos;m Lisa LaKisha, a software engineer interested in the space
            where technology, creativity, and problem-solving meet. What draws
            me to software development is understanding how things work,
            questioning how they could work better, and creating useful digital
            experiences.
          </p>
          <p>
            I start by understanding the problem before choosing a practical
            solution. My background in software engineering and software
            innovation shapes how I balance creative thinking with thoughtful
            implementation. Curiosity keeps me learning and helps me turn ideas
            into clear, useful software.
          </p>
        </div>
      </section>

      <JourneySection
        onFilterChange={() =>
          setJourneyFilterRevision((revision) => revision + 1)
        }
      />

      <section
        className="home-section home-toolkit-full"
        aria-labelledby="home-toolkit-title"
      >
        <div className="home-section-heading home-reveal">
          <div>
            <p className="home-section-eyebrow">TECHNOLOGIES / 03</p>
            <h2 id="home-toolkit-title">My Toolkit</h2>
          </div>
        </div>
        <ToolkitSection />
      </section>

      <section
        className="home-closing home-reveal"
        aria-labelledby="home-closing-title"
      >
        <div>
          <p className="home-closing-eyebrow">LET&apos;S TALK</p>
          <h2 id="home-closing-title">Good ideas start with a conversation.</h2>
        </div>
        <Link className="home-closing-link" to="/contact">
          Let&apos;s connect <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}

export default Home;
