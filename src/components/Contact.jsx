import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const globeRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const container = globeRef.current;
    if (!container || typeof window.Globe !== 'function') return;

    const globe = window
      .Globe()(container)
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor('#3B82F6')
      .atmosphereAltitude(0.25);

    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 2;
    globe.controls().enableZoom = false;

    const markerData = [
      {
        lat: 8.6,
        lng: 40.217,
        size: 0.15,
        color: '#FACC15',
        label: 'Arboye, Oromia, Ethiopia',
      },
    ];

    globe.pointOfView({ lat: 8.6, lng: 40.217, altitude: 2 }, 1000);
    globe
      .labelsData(markerData)
      .labelLat((d) => d.lat)
      .labelLng((d) => d.lng)
      .labelText((d) => d.label)
      .labelSize((d) => d.size * 15)
      .labelDotRadius((d) => d.size * 5)
      .labelColor((d) => d.color)
      .labelResolution(2);

    const handleResize = () => {
      globe.width(container.clientWidth);
      globe.height(container.clientHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      container.innerHTML = '';
    };
  }, []);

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
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      alert('Connection error. Could not send transmission.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section py-5 position-relative">
      <div className="container">
        <div className="row mb-5 text-center">
          <div className="col-12 z-index-2 reveal-bottom">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title text-white mt-2">
              Let&apos;s Build Something Amazing Together
            </h2>
            <div className="section-divider" />
            <p className="text-white-50 mt-3 body-text mx-auto" style={{ maxWidth: '600px' }}>
              Have a project in mind? A business idea? Or simply want to grow your brand online?
              I&apos;d love to hear from you. Every great product starts with a single conversation.
            </p>
          </div>
        </div>

        <div className="row g-3 mb-5 justify-content-center z-index-2 reveal-top">
          <div className="col-md-3 col-sm-6">
            <div className="contact-info-card">
              <i className="fas fa-envelope text-accent-red fs-2 mb-2" />
              <p className="text-white-50 small mb-1">Email</p>
              <a
                href={profile.emailHref}
                className="text-white text-decoration-none small fw-bold"
                style={{ wordBreak: 'break-all' }}
              >
                {profile.email}
              </a>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="contact-info-card">
              <i className="fas fa-phone text-success fs-2 mb-2" />
              <p className="text-white-50 small mb-1">Phone / WhatsApp</p>
              <a
                href={profile.phoneHref}
                className="text-white text-decoration-none small fw-bold"
              >
                {profile.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="contact-info-card">
              <i className="fab fa-telegram text-accent-yellow fs-2 mb-2" />
              <p className="text-white-50 small mb-1">Telegram</p>
              <a
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none small fw-bold"
              >
                {profile.telegramHandle}
              </a>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="contact-info-card">
              <i className="fab fa-github text-accent-red fs-2 mb-2" />
              <p className="text-white-50 small mb-1">GitHub</p>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none small fw-bold"
              >
                @Murad-Tu
              </a>
            </div>
          </div>
        </div>

        <div className="row mb-5 z-index-2" style={{ position: 'relative', zIndex: 100 }}>
          <div className="col-12 reveal-top">
            <div className="terminal-window" style={{ background: 'rgba(11,11,11,0.92)' }}>
              <div className="terminal-header d-flex align-items-center px-3">
                <div className="terminal-btn close" />
                <div className="terminal-btn minimize" />
                <div className="terminal-btn maximize" />
                <div
                  className="terminal-title mx-auto text-white-50 small"
                  style={{ fontFamily: 'monospace' }}
                >
                  guest@murad-tuna:~$ send your message here.
                </div>
              </div>
              <div
                className="terminal-body p-4"
                style={{ fontFamily: "'Fira Code','Courier New',Courier,monospace" }}
              >
                <p className="text-success mb-1">
                  &gt; Connection secure. Ready to receive your project details.
                </p>
                <p className="text-white-50 mb-4 small">
                  &gt; Fill in the form below I typically respond within{' '}
                  <span className="text-accent-yellow">24 hours</span>.
                </p>
                {!submitted ? (
                  <form id="terminal-form" onSubmit={handleSubmit}>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <input
                          type="text"
                          name="name"
                          className="terminal-form-input"
                          placeholder="👤  Your Name..."
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <input
                          type="email"
                          name="email"
                          className="terminal-form-input"
                          placeholder="✉️  Your Email..."
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        name="message"
                        className="terminal-form-input"
                        placeholder="💬  Tell me about your project or idea..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        required
                      />
                    </div>
                    <div className="text-center mt-3">
                      <button type="submit" className="terminal-submit-btn" disabled={sending}>
                        <i className="fas fa-paper-plane me-2" />
                        {sending ? './sending...' : 'Send Message'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-4 text-center">
                    <p className="text-success fs-5">
                      &gt; ✅ Message received! I&apos;ll get back to you within 24 hours.
                    </p>
                    <p className="text-white-50">
                      &gt; Thank you for reaching out. Let&apos;s build something great! 🚀
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row z-index-2">
          <div className="col-12 reveal-bottom">
            <div
              className="globe-wrapper"
              onClick={() => window.open(profile.mapsUrl, '_blank', 'noopener,noreferrer')}
              title="📍 Open My Location on Google Maps"
            >
              <div
                id="globeViz"
                ref={globeRef}
                className="globe-container w-100 d-flex justify-content-center align-items-center"
              />
              <div className="globe-label">
                <span style={{ fontSize: '1.2rem' }}>📍</span>
                <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>
                  Arboye, Oromia, Ethiopia
                </span>
                <span style={{ color: '#FACC15', fontSize: '0.8rem' }}>↗ Open in Maps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
