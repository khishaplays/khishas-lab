const education = {
  summary:
    "Software engineering at Moringa School gave me the practical foundation: Python, JavaScript, React, APIs, databases and the Git workflow behind real team projects. Software innovation taught me to ask what is worth building. Together with group projects and hackathons at The Catholic University of Eastern Africa, they shaped how I build: carefully, collaboratively and with the user in mind.",
  records: [
   {
  id: "moringa",
  institution: "Moringa School",
  programme: "Software Engineering",
  date: "May 2026 – December 2026",
  credential: "Certificate · awarded 4 December 2026",
  description:
    "Hands-on training in Python, JavaScript, React, APIs, databases and collaborative development with Git and GitHub.",
  learningAreas: [
    "Computer Science Fundamentals",
    "Front-end Engineering",
    "Back-end Engineering",
    "Full-stack Development",
    "API Development",
    "Python",
    "JavaScript",
    "React",
    "Databases",
    "Git/GitHub",
  ],
},
    {
      id: "strathmore",
      institution: "Strathmore University",
      programme: "Software Innovation",
      date: "2025 / 2026",
      relevantSkills: [
        "Python",
        "TypeScript",
        "Software Innovation",
        "Technical Problem-Solving",
        "Project-Based Learning",
      ],
      technicalLearning: {
        heading: "Technical Learning & Innovation",
        description:
          "My experience at Strathmore University brought together software innovation and hands-on technical learning. Through practical projects and exposure to the @iLabAfrica innovation environment, I explored how technology-driven solutions are shaped.",
        groups: [
          {
            label: "PRACTICAL LEARNING",
            items: ["Practical software development projects"],
          },
          {
            label: "INNOVATION EXPERIENCE",
            items: [
              "Learning and working on projects in the @iLabAfrica environment",
              "Technical learning and innovation through project work",
            ],
          },
        ],
        projectExamples: [],
      },
    },
    {
      id: "cuea",
      institution: "The Catholic University of Eastern Africa",
      abbreviation: "CUEA",
      focus: "Applied Software Development",
      date: "2025/2026",
      experience: [
        "Practical software development learning",
        "Group software projects",
        "Collaborative problem-solving",
        "Hackathon participation",
      ],
    },
    {
  id: "ict",
  institution: "Information and Communication Technology",
  programme: "ICT Studies",
  date: "Completed",
  credential: "Certificate · awarded 4 October 2024"
},
  ],
};

export const editableJourneyDetails = { education };

export const journeyMilestones = [
  {
    id: "learning",
    number: "01",
    stage: "Learning",
    eyebrow: "TECHNICAL EDUCATION & PROFESSIONAL DEVELOPMENT",
    title: "The Learning Behind the Building",
    status: "Learning",
    date: "",
    summary:
      "Software engineering, software innovation, group projects and hackathons shaped my learning.",
    projectIds: ["wanderly", "scribe", "mocha-desk", "task-manager"],
  },
  {
    id: "building",
    number: "02",
    stage: "Building",
    eyebrow: "APPLICATIONS & DEVELOPER TOOLS",
    title: "Turning ideas into applications",
    status: "In progress",
    date: "",
    summary:
      "The featured work spans a developer activity tracker, a browser workspace, and a task-management CLI.",
    details:
      "Scribe is listed as Building, Mocha Desk as Testing, and Task Management System as Reviewing in the current project data. These are distinct project statuses, not claims that the projects are finished.",
    projectIds: ["scribe", "mocha-desk", "task-manager"],
  },
  {
    id: "shipping",
    number: "03",
    stage: "Shipping",
    eyebrow: "A VERIFIED LIVE PROJECT",
    title: "Wanderly is live",
    status: "Deployed",
    date: "",
    summary:
      "Wanderly has a public Vercel deployment linked from its GitHub repository.",
    details:
      "The deployment responded successfully when checked. The featured-project data still describes Wanderly as Evolving, so a live deployment is presented alongside its ongoing project status—not as a claim that development is complete.",
    projectIds: ["wanderly"],
    liveUrl: "https://wanderly-omega-ecru.vercel.app",
  },
  {
    id: "evolving",
    number: "04",
    stage: "Evolving",
    eyebrow: "ONGOING WORK & GROWTH",
    title: "Keeping the work in motion",
    status: "Ongoing",
    date: "",
    summary:
      "The project archive and this portfolio continue to develop alongside the featured projects.",
    details:
      "Current project data records Wanderly as Evolving, Scribe as Building, Mocha Desk as Testing, and Task Management System as Reviewing.",
    projectIds: ["wanderly", "scribe", "mocha-desk", "task-manager"],
    portfolioUrl: "https://github.com/khishaplays/khishas-lab",
  },
];
