import "./Certificates.css";

import oracleFoundation from "./Oracle  Foundation.jpg";
import oracleAI from "./Oracle  AI Foundation.jpg";
import oracleGenAI from "./Oracle GEN AI.jpg";
import adobe from "./Adobe.jpg";
import infosys1 from "./Infosys 1.jpg";
import infosys2 from "./Infosys 2.jpg";
import infosys3 from "./Infosys 3.jpg";
import retech from "./RETECH Internship.jpg";
import pantech from "./PANTECH.png";
import upgrad from "./Upgrad.png";
import kodacy from "./Kodacy.jpg";
import uniathena from "./Uniathena.png";

const certificates = [
  {
    title: "Oracle OCI Foundations Associate",
    issuer: "Oracle",
    image: oracleFoundation,
  },
  {
    title: "Oracle OCI AI Foundations Associate",
    issuer: "Oracle",
    image: oracleAI,
  },
  {
    title: "Oracle Generative AI Professional",
    issuer: "Oracle",
    image: oracleGenAI,
  },
  {
    title: "Adobe Digital Marketing",
    issuer: "Adobe",
    image: adobe,
  },
  {
    title: "Infosys Springboard 1",
    issuer: "Infosys",
    image: infosys1,
  },
  {
    title: "Infosys Springboard 2",
    issuer: "Infosys",
    image: infosys2,
  },
  {
    title: "Infosys Springboard 3",
    issuer: "Infosys",
    image: infosys3,
  },
  {
    title: "RETECH Internship",
    issuer: "RETECH",
    image: retech,
  },
  {
    title: "PANTECH Certification",
    issuer: "PANTECH",
    image: pantech,
  },
  {
    title: "Upgrad Certification",
    issuer: "Upgrad",
    image: upgrad,
  },
  {
    title: "AI & ML Internship",
    issuer: "KODACY",
    image: kodacy,
  },
  {
    title: "Uniathena Certification",
    issuer: "Uniathena",
    image: uniathena,
  },
];

function Certificates() {
  return (
    <section id="certificates" className="certificates">
      <div className="section-title">
        <h2>Certificates</h2>

        <p>
          My professional certifications, internships and learning achievements
        </p>
      </div>

      <div className="certificate-grid">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <img
              src={certificate.image}
              alt={certificate.title}
              className="certificate-image"
            />

            <div className="certificate-content">
              <h3>{certificate.title}</h3>

              <p>{certificate.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;