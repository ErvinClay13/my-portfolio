import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data/profile";

// EmailJS public identifiers (safe to ship in client code).
const EMAILJS = {
  serviceId: "service_spzbvv5",
  templateId: "template_eso2v3n",
  publicKey: "nXe5clY5imZRjmuNb",
};

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, {
        publicKey: EMAILJS.publicKey,
      });
      form.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div>
          <h2>Let&apos;s work together</h2>
          <p className="lede">I&apos;m open to full-time roles and freelance projects. Send a message or email me directly.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>

        <form ref={form} className="contact-form" onSubmit={sendEmail}>
          <label>
            Name
            <input type="text" name="user_name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="user_email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>

          <button className="btn btn-dark" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <p className="form-status" role="status">
            {status === "sent" && "Thanks! Your message is on its way. I'll get back to you soon."}
            {status === "error" && (
              <>
                Something went wrong. Please email me at{" "}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
