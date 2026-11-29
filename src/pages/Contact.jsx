
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:aarchisurve2@gmail.com?subject=${subject}&body=${body}`;

    setStatus("Your email application is opening. Please send the message there.");
  }

  return (
    <main className="page-container inner-page">
      <p className="eyebrow">LET'S CONNECT / 04</p>

      <h1 className="section-heading">
        Let's make something <span>happen.</span>
      </h1>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>I'd love to hear from you.</h2>
          <p>
            Whether it's an opportunity, a project idea
            or just a friendly hello, feel free to reach out.
          </p>

          <div className="contact-detail">
            <span>EMAIL</span>
            <a href="mailto:aarchisurve2@gmail.com">
              aarchisurve2@gmail.com ↗
            </a>
          </div>

          <div className="contact-detail">
            <span>LOCATION</span>
            <p>India</p>
          </div>

          <div className="contact-detail">
            <span>STATUS</span>
            <p>Open to learning opportunities</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Your Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell me what's on your mind..."
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-primary submit-btn">
            Send Message ↗
          </button>

          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </main>
  );
}

export default Contact;
