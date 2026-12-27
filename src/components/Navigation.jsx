import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/portfolioData';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const offsets = navItems
        .map((item) => {
          const el = document.getElementById(item.id);
          return el ? { id: item.id, top: el.offsetTop - 120 } : null;
        })
        .filter(Boolean);

      const current = offsets.reduce(
        (acc, item) => (window.scrollY >= item.top ? item.id : acc),
        'home'
      );
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">
            M<span>T</span>
          </span>
          <span className="brand-text">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">{profile.roleLabel}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? 'active' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href={profile.cvUrl} download className="btn btn-primary btn-sm">
            Download CV <i className="fas fa-download" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <i className={mobileOpen ? 'fas fa-times' : 'fas fa-bars'} />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.cvUrl}
          download
          className="btn btn-primary btn-sm"
          style={{ width: '100%' }}
        >
          Download CV <i className="fas fa-download" />
        </a>
      </div>
    </header>
  );
}
