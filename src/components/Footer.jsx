import { navItems, profile, socialLinks } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer py-5 border-top border-secondary border-opacity-25 mt-5 z-index-2 position-relative glass-panel">
      <div className="container">
        <div className="row align-items-center text-center g-4">
          <div className="col-md-4">
            <img
              src="/resources/images/murad_logo.png"
              alt={`${profile.name} Logo`}
              style={{ height: '110px', width: '70%' }}
              className="mb-3"
            />
            <p className="text-white-50 body-text small mb-0">
              Turning Ideas Into Reality.
              <br />
              Design. Develop. Deliver.
            </p>
          </div>
          <div className="col-md-4 d-flex flex-column align-items-center">
            <h6
              className="text-white mb-3"
              style={{ letterSpacing: '2px', fontSize: '0.8rem', textTransform: 'uppercase' }}
            >
              Quick Links
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 align-items-center m-0">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-white-50 text-decoration-none footer-link-hover"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-4 text-center">
            <div className="d-flex justify-content-center gap-3 mb-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fs-4 footer-link-hover"
                  style={{ color: social.footerColor }}
                  title={social.name}
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
            <p className="text-white-50 mb-0 d-flex align-items-center justify-content-center">
              <img
                src="https://flagcdn.com/w40/et.png"
                alt="Ethiopia Flag"
                style={{ width: '28px', marginRight: '10px' }}
              />
              <a
                href={profile.phoneHref}
                className="text-white-50 text-decoration-none footer-link-hover"
              >
                {profile.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
        <hr className="border-secondary border-opacity-25 mt-4" />
        <p className="text-center text-white-50 small mb-0 mt-3">
          © 2026 <span className="text-white fw-bold">{profile.name}</span>. Designed &amp; Built
          with Murad in Ethiopia 🇪🇹
        </p>
      </div>
    </footer>
  );
}
