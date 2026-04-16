import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const emailJsServiceId =
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_5lqdiz8";
  const emailJsTemplateId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_pmykrfe";
  const emailJsPublicKey =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "EKlCbuzxLddT5Mltz";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          to_email: "info@mauritiusparadisecatering.co.uk",
          phone: formData.phone || "Not provided",
          message: formData.message,
          business_email: "info@mauritiusparadisecatering.co.uk",
        },
        emailJsPublicKey,
      );

      setSubmitMessage(
        "Thank you for your message! We will get back to you soon.",
      );
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setSubmitMessage(
        "Unable to send your message right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          {/* Info Column */}
          <div className="contact__info">
            <p className="section-eyebrow">Reach Out</p>
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">Call Us</span>
                  <span className="contact__detail-value">020 3609 3009</span>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">Email Us</span>
                  <span className="contact__detail-value">
                    info@mauritiusparadisecatering.co.uk
                  </span>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="contact__detail-label">Visit Us</span>
                  <span className="contact__detail-value">
                    Unit 63, Market Hall, Wood Green Shopping Centre, London N22
                    6YQ
                  </span>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="contact__map">
              <iframe
                src="https://www.google.com/maps?q=Unit%2063%2C%20Market%20Hall%2C%20Wood%20Green%20Shopping%20Centre%2C%20London%20N22%206YQ&output=embed"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mauritius Paradise Location"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="contact__form-wrapper">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="name" className="contact__label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="email" className="contact__label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="phone" className="contact__label">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="+44 XXX XXX XXXX"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="message" className="contact__label">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__input contact__textarea"
                  placeholder="How can we help you?"
                  rows="5"
                  required
                />
              </div>
              {submitMessage && (
                <p className="contact__submit-message">{submitMessage}</p>
              )}
              <button
                type="submit"
                className="btn-primary contact__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
