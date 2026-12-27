import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolioData';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'activate' | 'error', message: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const response = await fetch(profile.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          _replyto: formState.email,
          message: formState.message,
          _subject: `New Portfolio Message from ${formState.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const msg = typeof data.message === 'string' ? data.message : '';

      if (msg.toLowerCase().includes('activat')) {
        setStatus({
          type: 'activate',
          message:
            'Almost done! Check muradfuture2031@gmail.com (including Spam) and click "Activate Form" once to enable live email delivery.',
        });
      } else if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({
          type: 'success',
          message: "Your message was delivered to Murad's email! I'll reply within 24 hours.",
        });
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message:
            msg || 'Could not send message right now. Please try emailing muradfuture2031@gmail.com directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending message. Please check your connection or email directly.',
      });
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
            {status?.type === 'success' ? (
              <div className="form-success">
                <i className="fas fa-check-circle" />
                <h3>Message Sent!</h3>
                <p>{status.message}</p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: 16 }}
                  onClick={() => setStatus(null)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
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
                      name="email"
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
                    name="message"
                    className="form-control"
                    placeholder="Tell me about your project or idea..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  />
                </div>

                {status?.type === 'activate' && (
                  <div
                    style={{
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      color: '#92400e',
                      padding: '12px 14px',
                      borderRadius: 12,
                      fontSize: '0.84rem',
                      marginBottom: 14,
                    }}
                  >
                    <i className="fas fa-envelope-open-text" style={{ marginRight: 8 }} />
                    {status.message}
                  </div>
                )}

                {status?.type === 'error' && (
                  <div
                    style={{
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      color: '#991b1b',
                      padding: '12px 14px',
                      borderRadius: 12,
                      fontSize: '0.84rem',
                      marginBottom: 14,
                    }}
                  >
                    <i className="fas fa-exclamation-circle" style={{ marginRight: 8 }} />
                    {status.message}{' '}
                    <a
                      href={`${profile.emailHref}?subject=${encodeURIComponent(
                        `Portfolio Message from ${formState.name || 'Visitor'}`
                      )}&body=${encodeURIComponent(formState.message)}`}
                      style={{ textDecoration: 'underline', fontWeight: 700 }}
                    >
                      Open in Email App
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={sending}
                >
                  {sending ? 'Sending...' : 'Send Message'} <i className="fas fa-paper-plane" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
