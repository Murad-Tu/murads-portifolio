import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolioData';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const formData = new FormData();
      formData.append('name', formState.name);
      formData.append('email', formState.email);
      formData.append('message', formState.message);

      await fetch(profile.formSubmitEndpoint, {
        method: 'POST',
        body: formData,
      });

      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch {
      alert('Connection error. Please try emailing directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="cta-banner-wrap">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-copy">
              <span className="eyebrow">Let&apos;s Talk</span>
              <h2>Got a Project in Mind?</h2>
              <p>
                I&apos;m always open to new opportunities, collaborations, and exciting web
                products. Let&apos;s create something amazing together!
              </p>
            </div>
            <div className="cta-banner-action">
              <a href="#contact" className="btn btn-primary">
                Contact Me <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <section id="contact" className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Contact Me</span>
            <h2 className="section-heading">
              Let&apos;s <span>Talk</span>
            </h2>
            <p className="section-subtitle">
              Have a question, a business idea, or want to collaborate? Reach out directly or send
              a message — I typically respond within 24 hours.
            </p>

            <div className="contact-list">
              <a href={profile.emailHref} className="contact-item">
                <span className="contact-item-icon">
                  <i className="fas fa-envelope" />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
                </div>
              </a>

              <a href={profile.phoneHref} className="contact-item">
                <span className="contact-item-icon">
                  <i className="fas fa-phone" />
                </span>
                <div>
                  <small>Phone / WhatsApp</small>
                  <strong>{profile.phoneDisplay}</strong>
                </div>
              </a>

              <a
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-icon">
                  <i className="fab fa-telegram-plane" />
                </span>
                <div>
                  <small>Telegram</small>
                  <strong>{profile.telegramHandle}</strong>
                </div>
              </a>

              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-icon">
                  <i className="fas fa-map-marker-alt" />
                </span>
                <div>
                  <small>Location</small>
                  <strong>{profile.location}</strong>
                </div>
              </a>
            </div>

            <div className="hero-socials" style={{ marginTop: 22 }}>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label={social.name}
                  title={social.name}
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-card">
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Abebe Kebede"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    className="form-control"
                    placeholder="Tell me about your project or idea..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={sending}
                >
                  {sending ? 'Sending...' : 'Send Message'} <i className="fas fa-paper-plane" />
                </button>
              </form>
            ) : (
              <div className="form-success">
                <i className="fas fa-check-circle" />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
