import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-title">
        <h2>About Me</h2>
        <p>Get to know me better</p>
      </div>

      <div className="about-container">

        <div className="about-left">

          <h3>Who am I?</h3>

          <p>
            I'm <strong>Kailashini M</strong>, an Information Technology student
            passionate about Full Stack Development and Artificial Intelligence.
            I enjoy building responsive web applications, learning new
            technologies, and solving real-world problems through software.
          </p>

          <p>
            My goal is to become a skilled Full Stack Developer and contribute
            to impactful software solutions while continuously improving my
            technical knowledge.
          </p>

        </div>

        <div className="about-right">

          <div className="info-card">
            <h4>🎓 Education</h4>
            <p>B.E. Information Technology</p>
            <p>Tagore Engineering College</p>
            <p>CGPA: 8.3</p>
          </div>

          <div className="info-card">
            <h4>💻 Interests</h4>
            <p>Full Stack Development</p>
            <p>Artificial Intelligence</p>
            <p>UI/UX Design</p>
          </div>

          <div className="info-card">
            <h4>📍 Location</h4>
            <p>Tamil Nadu, India</p>
          </div>

          <div className="info-card">
            <h4>📧 Email</h4>
            <p>Kailashini2005@gmail.com</p>
          </div>

        </div>

      </div>

      <div className="stats">

        <div className="stat-card">
          <h2>5+</h2>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h2>25+</h2>
          <p>Certificates</p>
        </div>

        <div className="stat-card">
          <h2>5+</h2>
          <p>Internships</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Skills</p>
        </div>

      </div>

    </section>
  );
}

export default About;