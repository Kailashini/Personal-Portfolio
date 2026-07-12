import "./Skills.css";

const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React.js", level: 80 },
  { name: "Python", level: 90 },
  { name: "Java", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 70 },
  { name: "Flask", level: 85 },
  { name: "MySQL", level: 80 },
  { name: "SQLite", level: 90 },
  { name: "Git & GitHub", level: 85 },
];

function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="section-title">
        <h2>My Skills</h2>
        <p>Technologies I work with</p>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (

          <div className="skill-card" key={index}>

            <div className="skill-header">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="progress">

              <div
                className="progress-bar"
                style={{ width: `${skill.level}%` }}
              ></div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;