import React, { useRef } from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser"; 

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_71zqf7h',   
        'template_vhwa4sw',  
        form.current,
        'kwCBMYAcR4Nw8wO0h'    
      )
      .then(
        (result) => {
          console.log("Email sent successfully!", result.text);
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error("Email sending failed!", error.text);
          alert("Failed to send message. Please try again later.");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Get in Touch</h2>

      <div className="contact-container">

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <input type="text" name="from_name" placeholder="Your Name" required />
          <input type="email" name="from_email" placeholder="Your Email" required />
          <textarea name="message" rows="6" placeholder="Your Message" required></textarea>
          <button type="submit" className="btn-submit">Send Message</button>
        </form>


        <div className="contact-info">
          <h3>Contact Info</h3>
          <p><FaEnvelope /> rasika.nagarajansanthi@gmail.com</p>
          <p><FaEnvelope /> +91 8438097899</p>

          <h3>Follow Me</h3>
          <div className="soci-icons">
            <a href="https://github.com/Rasikanagarajan/Rasikanagarajan" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/rasika-nagarajan-449b08311" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="mailto:rasika.nagarajansanthi@gmail.com" target="_blank" rel="noopener noreferrer"><FaEnvelope /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
