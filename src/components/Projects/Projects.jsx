import "./Projects.css";

const projects = [
  {
    title: "AI-Based Wall Crack Detection",
    description:
      "An AI-powered web application that detects wall cracks from uploaded images and estimates repair cost using image processing.",
    tech: ["Flask", "Python", "OpenCV", "SQLite","YOLO"],
    github: "https://github.com/Kailashini",
    demo: "#"
  },


  {
    title: "AI Movie Recommendation",
    description:
      "Machine Learning project that recommends movies based on user interests using similarity algorithms.",
    tech: ["Python", "Machine Learning", "Pandas"],
    github: "https://github.com/Kailashini",
    demo: "#"
  },

  {
    title: "SMS Spam Detection",
    description:
      "Machine Learning model that classifies SMS messages as Spam or Ham using Natural Language Processing.",
    tech: ["Python", "Flask", "Scikit-Learn"],
    github: "https://github.com/Kailashini",
    demo: "#"
  },

  {
    title: "Interactive Resume Builder",
    description:
      "Responsive Resume Builder allowing users to create and download professional resumes instantly.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Kailashini",
    demo: "#"
  },

  {
    title: "Personal Portfolio Website",
    description:
      "Modern responsive developer portfolio built using React showcasing projects, skills and certifications.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/Kailashini",
    demo: "#"
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">

      <div className="section-title">
        <h2>Projects</h2>
        <p>Some of my recent works</p>
      </div>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">
              🚀
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">

              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}

            </div>

            <div className="project-buttons">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;