import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpen, ChevronDown, ChevronUp, Compass, GraduationCap, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import { editableJourneyDetails } from "../data/journey";
import {
  skillsAwaitingConfirmation,
  toolkitCategories,
  toolkitTechnologies,
} from "../data/toolkit";
import "./About.css";

const projectIds = ["wanderly", "scribe"];
const currentProjects = projects.filter((project) =>
  projectIds.includes(project.id),
);

function SectionHeading({ index, eyebrow, title, id }) {
  return (
    <div className="about-section-heading">
      <span className="about-section-index">{index}</span>
      <div>
        <p className="about-eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
    </div>
  );
}

function About() {
  const education = editableJourneyDetails.education;
  const aboutRef = useRef(null);
  const [isStrathmoreOpen, setIsStrathmoreOpen] = useState(false);
  const skillGroups = toolkitCategories
    .filter((category) => category !== "All")
    .map((category) => ({
      category,
      skills: toolkitTechnologies.filter(
        (technology) => technology.category === category,
      ),
    }))
    .filter(({ skills }) => skills.length > 0);

  useEffect(() => {
    aboutRef.current?.classList.add("about-reveal-ready");
    const revealItems = aboutRef.current?.querySelectorAll(".about-reveal");
    if (!revealItems) return undefined;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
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
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page" ref={aboutRef}>
      <section className="about-intro" aria-labelledby="about-title">
        <div className="about-intro-copy about-reveal">
          <p className="about-eyebrow">KHISHA'S LAB / A LITTLE ABOUT ME</p>
          <h1 id="about-title">Beyond the Code</h1>
          <div className="about-intro-prose">
            <p>
              I&apos;m Lisa LaKisha, a software engineer with an interest in the
              space where technology, creativity, and problem-solving meet.
            </p>
            <p>
              What draws me to software development isn&apos;t just writing
              code—it&apos;s understanding how things work, questioning how
              they could work better, and building solutions that make a
              difference.
            </p>
            <p>
              My background combines software engineering and software
              innovation, shaping how I approach projects from both a
              technical and creative perspective.
            </p>
            <p>
              Whether I&apos;m building independently or collaborating with a
              team, I value curiosity, thoughtful execution, and the
              opportunity to keep learning.
            </p>
          </div>
          <Link className="about-text-link" to="/projects">
            Explore what I’m building <ArrowDownRight size={17} />
          </Link>
        </div>

        <aside className="about-note" aria-label="A note from the workbench">
          <span className="about-note-number">FIELD NOTE / 001</span>
          <BookOpen size={25} strokeWidth={1.5} aria-hidden="true" />
          <p>Curiosity first. Make it clear. Keep learning.</p>
          <span className="about-note-rule" aria-hidden="true" />
          <span className="about-note-caption">A working practice</span>
        </aside>
      </section>

      <section className="about-section about-story" aria-labelledby="story-title">
        <SectionHeading
          index="01"
          eyebrow="HOW I THINK & BUILD"
          title="Curiosity, made practical"
        />
        <div className="about-philosophy-intro about-section-copy about-reveal">
          <h2 id="story-title">Understand the problem, then shape a useful solution.</h2>
          <p>
            I keep learning through the work, think carefully about the
            experience and system design, and balance creative ideas with
            practical implementation.
          </p>
        </div>
        <div className="about-principles about-reveal">
          <article className="about-principle">
            <span className="about-principle-icon">
              <Compass size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">01 / EXPLORE</span>
            <h3>Stay curious</h3>
            <p>Ask how things work and keep learning as the project evolves.</p>
          </article>
          <article className="about-principle">
            <span className="about-principle-icon">
              <Lightbulb size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">02 / SOLVE</span>
            <h3>Make the problem clear</h3>
            <p>Break a challenge down before choosing a practical next step.</p>
          </article>
          <article className="about-principle">
            <span className="about-principle-icon">
              <BookOpen size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">03 / BUILD</span>
            <h3>Balance idea and implementation</h3>
            <p>Use thoughtful design to turn creative direction into working software.</p>
          </article>
        </div>
      </section>

      <section className="about-section about-education about-reveal" aria-labelledby="education-title">
        <SectionHeading
          index="02"
          eyebrow="EDUCATION & CREDENTIALS"
          title="The Learning Behind the Building"
          id="education-title"
        />
        <p className="about-education-summary">{education.summary}</p>
        <div className="about-education-records">
          {education.records.map((record) => (
            <article className="about-education-card" key={record.id}>
              <div className="about-education-icon">
                <GraduationCap size={25} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                {record.focus && (
                  <p className="about-education-focus-label">
                    DESCRIPTIVE FOCUS
                  </p>
                )}
                <h3 className="about-education-programme">
                  {record.programme || record.focus}
                </h3>
                <p className="about-education-institution">
                  {record.institution}
                  {record.abbreviation && ` (${record.abbreviation})`}
                </p>
                <p className="about-education-date">{record.date}</p>
                {record.credential && (
                  <p className="about-education-credential">
                    {record.credential}
                  </p>
                )}
                {record.relevantSkills && (
                  <>
                    <p className="about-education-label">RELEVANT SKILLS</p>
                    <ul className="about-learning-areas">
                      {record.relevantSkills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </>
                )}
                {record.learningAreas && (
                  <>
                    <p className="about-education-label">
                      RELEVANT LEARNING AREAS
                    </p>
                    <ul className="about-learning-areas">
                      {record.learningAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </>
                )}
                {record.experience && (
                  <>
                    <p className="about-education-label">
                      EXPERIENCE INCLUDES
                    </p>
                    <ul className="about-learning-areas">
                      {record.experience.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
                {record.technicalLearning && (
                  <div className="about-strathmore-learning">
                    <button
                      className="about-education-expand"
                      type="button"
                      aria-expanded={isStrathmoreOpen}
                      aria-controls="strathmore-technical-learning"
                      onClick={() => setIsStrathmoreOpen((open) => !open)}
                    >
                      <span>{record.technicalLearning.heading}</span>
                      {isStrathmoreOpen ? (
                        <ChevronUp size={17} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={17} aria-hidden="true" />
                      )}
                    </button>
                    <div
                      className="about-strathmore-details"
                      id="strathmore-technical-learning"
                      hidden={!isStrathmoreOpen}
                    >
                      <p>{record.technicalLearning.description}</p>
                      {record.technicalLearning.groups.map((group) => (
                        <div key={group.label}>
                          <p className="about-education-label">{group.label}</p>
                          <ul className="about-learning-areas">
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-section about-philosophy"
        id="group-work"
        aria-labelledby="work-title"
      >
        <SectionHeading
          index="03"
          eyebrow="HOW I WORK"
          title="Collaboration in practice"
        />
        <div className="about-philosophy-intro about-reveal">
          <h2 id="work-title">Contributing through shared workflows.</h2>
          <p>
            In group software projects, I use Jira to coordinate tasks and
            GitHub to work within shared development workflows.
          </p>
        </div>
        <div className="about-principles about-work-principles about-reveal">
          <article className="about-principle">
            <span className="about-principle-icon">
              <BookOpen size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">01 / COORDINATE</span>
            <h3>Organize tasks in Jira</h3>
            <p>
              Keep shared work visible by coordinating tasks as part of a
              group project.
            </p>
          </article>
          <article className="about-principle">
            <span className="about-principle-icon">
              <Compass size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">02 / CONTRIBUTE</span>
            <h3>Work with GitHub</h3>
            <p>
              Use shared repositories as part of a collaborative development
              workflow.
            </p>
          </article>
          <article className="about-principle">
            <span className="about-principle-icon">
              <Lightbulb size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="about-principle-number">03 / COMMUNICATE</span>
            <h3>Keep contributions aligned</h3>
            <p>
              Share updates with teammates while contributing to the project’s
              common goals.
            </p>
          </article>
        </div>
        <Link className="about-text-link about-work-link" to="/projects">
          Explore the project workbench <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className="about-section about-skills about-reveal" aria-labelledby="skills-title">
        <SectionHeading
          index="04"
          eyebrow="SKILLS IN PRACTICE"
          title="Tools and ideas I work with"
          id="skills-title"
        />
        <p className="about-skills-intro">
          These skills are supported by project data, coursework, or the
          collaborative experience described above.
        </p>
        <div className="about-skill-groups">
          {skillGroups.map(({ category, skills }) => (
            <details className="about-skill-group" key={category}>
              <summary>
                <span>{category}</span>
                <span>{skills.length} skills</span>
              </summary>
              <ul className="about-skill-tags">
                {skills.map((skill) => (
                  <li key={skill.id}>{skill.name}</li>
                ))}
              </ul>
            </details>
          ))}
          <details className="about-skill-group about-suggested-skills">
            <summary>
              <span>Suggested skills — awaiting confirmation</span>
              <span>{skillsAwaitingConfirmation.length} groups</span>
            </summary>
            <p>
              These suggestions are not presented as confirmed experience.
              Confirm them before adding them to the Toolkit.
            </p>
            <div className="about-suggested-groups">
              {skillsAwaitingConfirmation.map(({ category, skills }) => (
                <div key={category}>
                  <h3>{category}</h3>
                  <ul className="about-skill-tags">
                    {skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
        <div className="about-skills-links">
          <Link className="about-text-link" to="/skills">
            Explore the Toolkit <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link className="about-text-link" to="/contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="about-section about-building about-reveal" aria-labelledby="building-title">
        <SectionHeading
          index="05"
          eyebrow="ON THE WORKBENCH"
          title="Currently building"
        />
        <div className="about-building-heading">
          <h2 id="building-title">A few projects in progress.</h2>
          <span>NOTES FROM THE STUDIO</span>
        </div>
        <div className="about-projects">
          {currentProjects.map((project) => (
            <article className="about-project-card" key={project.id}>
              <div className="about-project-topline">
                <span>{project.number} / {project.type}</span>
                <span className="about-project-status">{project.status}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="about-project-tags" aria-label={`${project.name} technologies`}>
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <Link
                className="about-project-link"
                to="/projects"
                aria-label={`Explore ${project.name} and other projects`}
              >
                View work <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
          <article className="about-project-card about-lab-card">
            <div className="about-project-topline">
              <span>003 / PERSONAL SPACE</span>
              <span className="about-project-status">Evolving</span>
            </div>
            <h3>Khisha&apos;s Lab</h3>
            <p>
              This portfolio: a place to bring together my projects, notes, and
              ongoing software engineering practice.
            </p>
            <div className="about-project-tags" aria-label="Khisha's Lab technologies">
              {["React", "Vite", "CSS"].map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <Link className="about-project-link" to="/journal">
              Read the journal <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="about-cta about-reveal" aria-labelledby="about-cta-title">
        <div>
          <p className="about-eyebrow">NEXT, LET’S MAKE SOMETHING</p>
          <h2 id="about-cta-title">
            Good ideas start
            <br />
            with a conversation.
          </h2>
        </div>
        <div className="about-cta-links">
          <Link className="about-cta-secondary" to="/skills">
            Explore the Toolkit <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link className="about-cta-primary" to="/projects">
            Explore my projects <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link className="about-cta-secondary" to="/contact">
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;