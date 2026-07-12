import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">

          <h2>Kailashini M</h2>

          <p>
            Full Stack Developer | AI Enthusiast | IT Student
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-social">

          <h3>Connect</h3>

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

      </div>

      <button
        className="top-btn"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        <FaArrowUp />
      </button>

      <div className="copyright">
        © {new Date().getFullYear()} Kailashini M. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;