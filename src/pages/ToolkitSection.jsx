import { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import { toolkitCategories, toolkitTechnologies } from "../data/toolkit";
import "./Skills.css";

const portfolioRepository = {
  name: "Khisha's Lab",
  github: "https://github.com/khishaplays/khishas-lab",
};

function TechnologyButton({ technology, selected, onSelect }) {
  return (
    <li>
      <button
        className="toolkit-technology-button"
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(technology.id)}
      >
        <span className="toolkit-technology-name">{technology.name}</span>
        <span className="toolkit-technology-category">
          {technology.category}
        </span>
      </button>
    </li>
  );
}

function ProjectReference({ project }) {
  return (
    <div className="toolkit-project-reference">
      <span>{project.name}</span>
      <div>
        <Link className="toolkit-project-link" to="/projects">
          Project archive <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
        {project.github && (
          <a
            className="toolkit-project-link"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Repository <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

function TechnologyDetails({ technology }) {
  const relatedProjects = (technology.projectIds || [])
    .map((projectId) => projects.find((project) => project.id === projectId))
    .filter(Boolean);

  if (technology.includesPortfolio) {
    relatedProjects.push(portfolioRepository);
  }

  return (
    <section
      className="toolkit-detail"
      aria-labelledby="toolkit-detail-title"
      aria-live="polite"
    >
      <div className="toolkit-detail-topline">
        <p className="toolkit-eyebrow">TECHNOLOGY NOTE</p>
        <span>{technology.category.toUpperCase()}</span>
      </div>
      <h3 id="toolkit-detail-title">{technology.name}</h3>
      <p className="toolkit-detail-summary">{technology.summary}</p>
      <p className="toolkit-detail-copy">{technology.details}</p>

      {relatedProjects.length > 0 && (
        <div className="toolkit-related-projects">
          <h4>RELATED PROJECTS / SOURCE</h4>
          <div className="toolkit-project-references">
            {relatedProjects.map((project) => (
              <ProjectReference
                key={project.id || project.name}
                project={project}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function ToolkitSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTechnologyId, setSelectedTechnologyId] = useState(
    toolkitTechnologies[0]?.id ?? null,
  );

  const visibleTechnologies =
    activeCategory === "All"
      ? toolkitTechnologies
      : toolkitTechnologies.filter(
          (technology) => technology.category === activeCategory,
        );
  const selectedTechnology =
    visibleTechnologies.find(
      (technology) => technology.id === selectedTechnologyId,
    ) ?? visibleTechnologies[0];

  function selectCategory(category) {
    setActiveCategory(category);
    const technologies =
      category === "All"
        ? toolkitTechnologies
        : toolkitTechnologies.filter(
            (technology) => technology.category === category,
          );

    if (!technologies.some(({ id }) => id === selectedTechnologyId)) {
      setSelectedTechnologyId(technologies[0]?.id ?? null);
    }
  }

  return (
    <section
      className="toolkit-section toolkit-interactive-section"
      aria-label="Interactive toolkit"
    >
      <div className="toolkit-controls scroll-reveal">
        <div
          className="toolkit-filters"
          role="group"
          aria-label="Filter skills and tools by category"
        >
          {toolkitCategories.map((category) => (
            <button
              className="toolkit-filter"
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="toolkit-count" role="status" aria-live="polite">
          {String(visibleTechnologies.length).padStart(2, "0")} SKILLS &amp; TOOLS
        </span>
      </div>

      <div className="toolkit-browser">
        <ul
          className="toolkit-technology-list scroll-reveal"
          aria-label="Skills and tools"
        >
          {visibleTechnologies.map((technology) => (
            <TechnologyButton
              key={technology.id}
              technology={technology}
              selected={selectedTechnology?.id === technology.id}
              onSelect={setSelectedTechnologyId}
            />
          ))}
        </ul>
        {selectedTechnology && (
          <TechnologyDetails
            key={selectedTechnology.id}
            technology={selectedTechnology}
          />
        )}
      </div>
    </section>
  );
}

export default ToolkitSection;
