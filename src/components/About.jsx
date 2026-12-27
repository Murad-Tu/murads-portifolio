import { infoCards, profile } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section section-soft">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-accent-shape" aria-hidden="true" />
          <div className="about-script-tag" aria-hidden="true">
            Creative
            <br />
            Builder
          </div>
          <div className="about-photo-card">
            <img
              src="/resources/images/muradcoded.png"
              alt={`${profile.name} coding portrait`}
            />
          </div>
          <div className="about-exp-badge">
            <div className="about-exp-icon">
              <i className="fas fa-laptop-code" />
            </div>
            <div>
              <strong>3+ Years</strong>
              <span>Building Web Apps</span>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">About Me</span>
          <h2 className="section-heading">
            I&apos;m {profile.firstName} <span>{profile.lastName}</span>
          </h2>
          <p>
            I&apos;m a passionate Full-Stack Developer and Information Technology student at{' '}
            <strong>{profile.university}</strong>. I love turning complex ideas into simple,
            responsive, and impactful web applications — from AI chat interfaces and streaming apps
            to full-stack community forums and business systems.
          </p>

          <div className="about-info-grid">
            {infoCards.map((item) => (
              <div className="about-info-item" key={item.label}>
                <i className={item.icon} />
                <div>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="about-quote">
            &ldquo;Design. Code. Growth. — My mission is to bring your idea to life and help your
            brand stand out online.&rdquo;
          </blockquote>

          <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#contact" className="btn btn-primary">
              Let&apos;s Work Together <i className="fas fa-arrow-right" />
            </a>
            <a href={profile.cvUrl} download className="btn btn-outline">
              Download CV <i className="fas fa-download" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
