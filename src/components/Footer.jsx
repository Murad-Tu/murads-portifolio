import { navItems, profile, socialLinks } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="brand">
            <span className="brand-mark">
              M<span>T</span>
            </span>
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role">{profile.roleLabel}</span>
            </span>
          </a>

          <ul className="footer-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>

          <div className="hero-socials" style={{ marginTop: 0 }}>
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

        <div className="footer-bottom">
          <span>
            © 2026 <strong>{profile.name}</strong>. Built in Ethiopia 🇪🇹
          </span>
          <button
            type="button"
            className="scroll-top-btn"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <i className="fas fa-arrow-up" />
          </button>
        </div>
      </div>
    </footer>
  );
}
