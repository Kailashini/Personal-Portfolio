import "./Hero.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <h3>Hello, I'm</h3>

        <h1>Kailashini M</h1>

        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            2000,
            "AI Enthusiast",
            2000,
            "Web Developer",
            2000,
            "Frontend Developer",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="typing"
        />

        <p>
          Passionate Information Technology student with an interest in
          Full Stack Development, Artificial Intelligence, and modern web
          technologies. I enjoy building responsive web applications,
          solving real-world problems, and continuously learning new skills.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            Download Resume
          </a>

        </div>

        <div className="social-icons">

<a
  href="https://github.com/Kailashini"
  target="_blank"
  rel="noreferrer"
>
   <FaGithub />
</a>


<a
  href="https://www.linkedin.com/in/kailashini"
  target="_blank"
  rel="noreferrer"
>
 <FaLinkedin />
</a>
          

<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=kailashini2005@gmail.com"
  target="_blank"
  rel="noreferrer"
  aria-label="Email"
>
  <FaEnvelope />
</a>
        </div>

      </div>

      <div className="hero-right">

        <img src="/Profile.jpeg" alt="Profile" className="profile-image" />

      </div>

    </section>
  );
}

export default Hero;