import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { heroStats, profile, socialLinks, toolsList, typedRoles } from '../data/portfolioData';

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: typedRoles,
      typeSpeed: 60,
      backSpeed: 36,
      backDelay: 1800,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });
    return () => typed.destroy();
  }, []);

  return (
    <>
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-hello">
              <span className="status-dot" />
              Hello, I&apos;m Available for Work
            </div>

            <h1 className="hero-title">
              {profile.firstName} <span>{profile.lastName}</span>
            </h1>

            <div className="hero-role">
              <span ref={typedRef} />
            </div>

            <p className="hero-desc">
              I&apos;m a Full-Stack Developer based in Ethiopia, passionate about building fast,
              modern, and user-centered web applications that help brands stand out and grow.
            </p>

            <div className="hero-ctas">
              <a href="#portfolio" className="btn btn-primary">
                View My Work <i className="fas fa-arrow-right" />
              </a>
              <a href="#contact" className="btn btn-outline">
                Hire Me <i className="fas fa-envelope" />
              </a>
            </div>

            <div className="hero-socials">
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

            <div className="hero-stats">
              {heroStats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-dots" aria-hidden="true" />
            <div className="hero-shape" aria-hidden="true" />

            <div className="hero-note" aria-hidden="true">
              Building
              <br />
              Better Web
              <br />
              Experiences
              <span />
            </div>

            <div className="hero-photo-frame">
              <img
                src="/resources/images/yellowbg.png"
                alt={`${profile.name} — Full-Stack Developer`}
              />
            </div>

            <div className="hero-availability">
              <span className="status-dot" />
              <div>
                <small>Currently open for</small>
                <strong>Freelance &amp; Projects</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="tools-strip">
        <div className="container tools-strip-inner">
          <span className="tools-label">Core Technologies</span>
          <div className="tools-list">
            {toolsList.map((tool) => (
              <span className="tool-chip" key={tool.label}>
                <i className={tool.icon} style={{ color: tool.color }} />
                {tool.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
