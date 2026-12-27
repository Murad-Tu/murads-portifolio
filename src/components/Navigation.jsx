import { useState } from 'react';
import { navItems, profile, socialLinks } from '../data/portfolioData';

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <>
      {/* Mobile Header */}
      <nav className="navbar navbar-dark mobile-header d-md-none fixed-top glass-panel px-3 z-index-3">
        <div className="container-fluid">
          <a className="navbar-brand logo" href="#home">
            <img src="/resources/images/murad_logo.png" alt={profile.name} className="w-25" />
          </a>
          <button
            className="navbar-toggler border-0 shadow-none text-white"
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <i className="fas fa-bars fs-2 text-accent-red" />
          </button>
        </div>
      </nav>

      {/* Mobile Offcanvas Sidebar */}
      {mobileOpen && (
        <div
          className="offcanvas-backdrop fade show d-md-none"
          onClick={() => setMobileOpen(false)}
          style={{ zIndex: 1040 }}
        />
      )}
      <div
        className={`offcanvas offcanvas-end text-bg-dark mobile-offcanvas d-md-none ${
          mobileOpen ? 'show' : ''
        }`}
        tabIndex="-1"
        style={{
          visibility: mobileOpen ? 'visible' : 'hidden',
          zIndex: 1050,
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <div className="offcanvas-header border-bottom border-secondary border-opacity-25">
          <h5 className="offcanvas-title logo">
            <img src="/resources/images/murad_logo.png" alt={profile.name} className="w-25" />
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
        </div>
        <div className="offcanvas-body d-flex flex-column">
          <ul className="navbar-nav mb-auto fs-4">
            {navItems.map((item) => (
              <li className="nav-item mb-3" key={item.id}>
                <a
                  className="nav-link text-white offcanvas-link nav-hover-fx"
                  href={`#${item.id}`}
                  onClick={(e) => handleMobileNav(e, item.id)}
                >
                  <i className={`${item.icon} me-3 ${item.colorClass}`} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tablet Header */}
      <nav className="navbar navbar-expand-md navbar-dark tablet-header d-none d-md-flex d-lg-none fixed-top glass-panel px-4 z-index-3 w-100">
        <a className="navbar-brand logo" href="#home">
          <img src="/resources/images/murad_logo.png" alt={profile.name} className="w-25" />
        </a>
        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav gap-4">
            {navItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <a className="nav-link text-white nav-hover-fx" href={`#${item.id}`}>
                  <i className={`${item.icon} me-2 ${item.colorClass}`} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="desktop-sidebar d-none d-lg-flex flex-column align-items-center py-5 z-index-3">
        <div className="profile-container mb-4 reveal-top delay-2">
          <img src="/resources/images/yellowbg.png" alt={profile.name} className="profile-img" />
        </div>
        <h3 className="text-white fw-bold mb-1 text-center px-2 reveal-left">{profile.name}</h3>
        <p
          className="text-accent-red small mb-1 text-center fw-bold"
          style={{ fontSize: '0.78rem', letterSpacing: '1.5px' }}
        >
          {profile.title}
        </p>
        <p className="text-white-50 small mb-5 text-center px-3" style={{ fontSize: '0.8rem' }}>
          Turning Ideas Into Reality.
          <br />
          <span className="text-accent-yellow">Design</span>
          <span className="text-accent-red">.Code.</span>
          <span className="text-success">Growth.</span>
        </p>

        <ul className="nav flex-column w-100 px-4 mb-auto sidebar-nav gap-2">
          {navItems.map((item, idx) => (
            <li className="nav-item" key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link nav-hover-fx ${idx === 0 ? 'active' : ''}`}
              >
                <i className={`${item.icon} me-3 ${item.colorClass}`} />
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer w-100 px-4 text-center mt-4">
          <div className="d-flex justify-content-center gap-3 mb-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon text-white"
                title={social.name}
              >
                <i className={`${social.icon} ${social.sidebarColor}`} />
              </a>
            ))}
          </div>
          <p className="text-white-50 small mb-3">
            <i className="fas fa-phone-alt me-2 text-success" />
            {profile.phoneDisplay}
          </p>
          <a href="#contact" className="btn btn-primary-custom w-100">
            Hire Me Now
          </a>
        </div>
      </aside>
    </>
  );
}
