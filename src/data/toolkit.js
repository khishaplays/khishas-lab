export const toolkitCategories = [
  "All",
  "Software Development",
  "Developer Tools",
  "Collaboration",
  "Software Innovation",
];

export const toolkitTechnologies = [
  {
    id: "react",
    name: "React",
    category: "Software Development",
    summary: "A JavaScript library for building component-based user interfaces.",
    details:
      "React is listed in Wanderly's project stack and is also used by Khisha's Lab, the React application this toolkit belongs to.",
    projectIds: ["wanderly"],
    includesPortfolio: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Software Development",
    summary: "The language used to build interactive web experiences.",
    details:
      "JavaScript is listed in the Mocha Desk stack, a browser new-tab workspace.",
    projectIds: ["mocha-desk"],
  },
  {
    id: "html",
    name: "HTML",
    category: "Software Development",
    summary: "The markup language that structures web content.",
    details: "HTML is listed in the Mocha Desk project stack.",
    projectIds: ["mocha-desk"],
  },
  {
    id: "css",
    name: "CSS",
    category: "Software Development",
    summary: "Stylesheets for layout, presentation, and responsive interfaces.",
    details:
      "CSS is listed in the Mocha Desk stack and is used throughout Khisha's Lab.",
    projectIds: ["mocha-desk"],
    includesPortfolio: true,
  },
  {
    id: "python",
    name: "Python",
    category: "Software Development",
    summary: "A general-purpose language used across backend and CLI projects.",
    details:
      "Python is listed in the stacks for Wanderly, Scribe CLI, and Task Management System.",
    projectIds: ["wanderly", "scribe", "task-manager"],
  },
  {
    id: "flask",
    name: "Flask",
    category: "Software Development",
    summary: "A Python web framework for building backend applications and APIs.",
    details: "Flask is listed in Wanderly's full-stack project data.",
    projectIds: ["wanderly"],
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    category: "Software Development",
    summary: "A Python SQL toolkit and object-relational mapper.",
    details:
      "SQLAlchemy is listed in Wanderly's stack. The project data does not specify a database engine.",
    projectIds: ["wanderly"],
  },
  {
    id: "git",
    name: "Git",
    category: "Developer Tools",
    summary: "Version control for tracking project changes.",
    details:
      "The portfolio and featured project repositories are maintained as Git repositories.",
    projectIds: ["wanderly", "scribe", "mocha-desk", "task-manager"],
    includesPortfolio: true,
  },
  {
    id: "version-control",
    name: "Version Control",
    category: "Developer Tools",
    summary: "Tracking and managing changes to software projects.",
    details:
      "Git is used across the portfolio and featured project repositories, providing evidence for version-control workflows.",
    projectIds: ["wanderly", "scribe", "mocha-desk", "task-manager"],
    includesPortfolio: true,
  },
  {
    id: "github",
    name: "GitHub",
    category: "Collaboration",
    summary: "A platform hosting the portfolio's public project repositories.",
    details:
      "The featured projects include public GitHub repository links in the project archive.",
    projectIds: ["wanderly", "scribe", "mocha-desk", "task-manager"],
    includesPortfolio: true,
  },
  {
    id: "vs-code",
    name: "VS Code",
    category: "Developer Tools",
    summary: "A code editor with workspace settings that can be kept local.",
    details:
      "The portfolio repository ignores local .vscode workspace files so editor-specific settings are not committed.",
    includesPortfolio: true,
  },
  {
    id: "typer",
    name: "Typer",
    category: "Developer Tools",
    summary: "A Python library for building command-line interfaces.",
    details: "Typer is listed in the Scribe CLI project stack.",
    projectIds: ["scribe"],
  },
  {
    id: "rich",
    name: "Rich",
    category: "Developer Tools",
    summary: "A Python library for formatting terminal output.",
    details: "Rich is listed in the Scribe CLI project stack.",
    projectIds: ["scribe"],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "Software Development",
    summary: "HTTP-based interfaces for exchanging application data.",
    details:
      "REST API design and HTTP response behavior are documented in the Flask CRUD API Lab journal entry.",
    projectIds: [],
    contextPath: "/journal",
    contextLabel: "Engineering Journal notes",
  },
  {
    id: "jira",
    name: "Jira",
    category: "Collaboration",
    summary: "Task coordination for collaborative software projects.",
    details:
      "Used to coordinate tasks and contribute to group software development.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "collaborative-task-management",
    name: "Collaborative Task Management",
    category: "Collaboration",
    summary: "Organizing and coordinating shared project tasks.",
    details:
      "Confirmed group-project experience includes collaborative task management using Jira.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    category: "Collaboration",
    summary: "Contributing to software projects alongside a group.",
    details:
      "Collaborative group-project experience includes shared communication and development workflows.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "team-communication",
    name: "Team Communication",
    category: "Collaboration",
    summary: "Communicating with teammates while coordinating software work.",
    details:
      "Team communication is part of the confirmed collaborative project experience.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "shared-workflows",
    name: "Shared Development Workflows",
    category: "Collaboration",
    summary: "Working with others through shared software development processes.",
    details:
      "Confirmed group-project experience includes contributing through shared development workflows.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "collaborative-problem-solving",
    name: "Collaborative Problem-Solving",
    category: "Collaboration",
    summary: "Working through software challenges with project teammates.",
    details:
      "Collaborative problem-solving is part of the confirmed group software project experience at CUEA.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "Group project experience",
  },
  {
    id: "hackathon-participation",
    name: "Hackathon Participation",
    category: "Collaboration",
    summary: "Taking part in hackathon activities as part of software development learning.",
    details:
      "Hackathon participation is included in the confirmed CUEA experience.",
    projectIds: [],
    contextPath: "/about#group-work",
    contextLabel: "CUEA experience",
  },
  {
    id: "software-innovation",
    name: "Software Innovation",
    category: "Software Innovation",
    summary: "A field of study represented by the Strathmore University certificate.",
    details:
      "The education section lists Software Innovation at Strathmore University (2025 / 2026), Certificate.",
    projectIds: [],
  },
  {
    id: "creative-thinking",
    name: "Creative Thinking",
    category: "Software Innovation",
    summary: "Bringing creative thinking to practical technology solutions.",
    details:
      "Creative thinking is included in the portfolio's education summary for software innovation.",
    projectIds: [],
  },
  {
    id: "problem-solving",
    name: "Problem-Solving",
    category: "Software Innovation",
    summary: "Applying technical problem-solving to software development.",
    details:
      "Problem-solving is reflected in the education summary and the stated approach to software development.",
    projectIds: [],
  },
];

export const exploringTechnologies = [];

export const skillsAwaitingConfirmation = [
  {
    category: "Software Development",
    skills: ["SQL"],
  },
  {
    category: "Development Tools",
    skills: ["Debugging", "Testing"],
  },
  {
    category: "Collaboration",
    skills: ["Agile Collaboration", "Project Coordination"],
  },
  {
    category: "Software Innovation",
    skills: ["Product Ideation", "Design Thinking", "User-Centered Design"],
  },
  {
    category: "Professional Skills",
    skills: ["Technical Communication", "Adaptability"],
  },
];
