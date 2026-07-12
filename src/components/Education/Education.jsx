import "./Education.css";

function Education() {
  return (
    <section id="education" className="education">

      <div className="section-title">
        <h2>Education</h2>
        <p>My Academic Journey</p>
      </div>

      <div className="timeline">

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="year">2023 - 2027</span>

            <h3>B.E. Information Technology</h3>

            <h4>Tagore Engineering College</h4>

            <p>
              Anna University
            </p>

            <p>
              CGPA : 8.3
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="year">2021 - 2023</span>

            <h3>Higher Secondary (HSC)</h3>

            <h4>Neelan Matriculation Higher secondary School</h4>

            <p>
              Computer Science
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="year">2020 - 2021</span>

            <h3>Secondary School (SSLC)</h3>

            <h4>Neelan Matriculation Higher secondary School</h4>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;