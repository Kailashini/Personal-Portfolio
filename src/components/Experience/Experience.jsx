import "./Experience.css";

const experiences = [
  {
    company: "Vaults of Code",
    role: "Web Development Intern",
    duration: "2025",
    description:
      "Worked on responsive web development projects and improved frontend development skills using HTML, CSS and JavaScript."
  },
  {
    company: "Oasis Infobyte",
    role: "Web Development & Design Intern",
    duration: "2025",
    description:
      "Built multiple frontend projects including Calculator, Tribute Page, To-Do App and Login Authentication System."
  },
  {
    company: "FlyRank AI",
    role: "AI Intern",
    duration: "2025",
    description:
      "Learned AI tools, prompt engineering concepts and completed industry-oriented assignments."
  },
  {
    company: "Saiket Systems",
    role: "Full Stack Development Intern",
    duration: "2025",
    description:
      "Worked with frontend and backend technologies while building practical web applications."
  },
  {
    company: "Kodacy",
    role: "AI & Machine Learning Intern",
    duration: "2025",
    description:
      "Explored Machine Learning fundamentals, AI workflows and real-world datasets."
  }
];

function Experience() {
  return (
    <section id="experience" className="experience">

      <div className="section-title">
        <h2>Experience</h2>
        <p>Internships & Professional Learning</p>
      </div>

      <div className="experience-grid">

        {experiences.map((item, index) => (

          <div className="experience-card" key={index}>

            <span className="experience-year">
              {item.duration}
            </span>

            <h3>{item.company}</h3>

            <h4>{item.role}</h4>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Experience;