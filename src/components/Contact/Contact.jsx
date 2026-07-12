import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_xji8nj3",
        "template_tvvnnja",
        form.current,
        "PNdeEvF0r9M451eiZ"
      )
      .then(
        (result) => {
          console.log("SUCCESS:", result);

          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log("========== EMAILJS ERROR ==========");
          console.log("Status:", error.status);
          console.log("Text:", error.text);
          console.log("Full Error:", error);
          console.log("===================================");

          alert(
            `❌ Failed to send message.\n\nStatus: ${error.status}\nMessage: ${error.text}`
          );
        }
      );
  };

  return (
    <section id="contact" className="contact">
      <div className="section-title">
        <h2>Contact Me</h2>
        <p>Let's connect and build something amazing.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>
            Feel free to contact me for internships, projects,
            collaborations or any exciting opportunities.
          </p>

          <div className="info">
            <FaEnvelope className="icon" />
            <span>kailashini2005@gmail.com</span>
          </div>

          <div className="info">
            <FaPhoneAlt className="icon" />
            <span>+91 7845703594</span>
          </div>

          <div className="info">
            <FaMapMarkerAlt className="icon" />
            <span>Tamil Nadu, India</span>
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;