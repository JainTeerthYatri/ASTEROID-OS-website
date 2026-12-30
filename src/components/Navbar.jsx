import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Download } from 'lucide-react';
import { AsteroidLogo } from './AsteroidLogo';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'The OS', to: '/os' },
  { label: 'Gaming', to: '/gaming' },
  { label: 'AI Hub', to: '/ai-hub' },
  { label: 'Security', to: '/security' },
  { label: 'Features', to: '/features' },
  { label: 'Community', to: '/community' },
];

export function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const mobileOpen = openForPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar-floating" aria-label="Primary Navigation">
        <Link to="/" className="navbar-brand" aria-label="ASTEROID OS Home">
          <AsteroidLogo size={32} showWordmark={true} />
        </Link>

        <ul className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <Link to="/os" className="nav-btn-explore" id="nav-explore-btn">
            <Compass size={15} />
            <span>Explore</span>
          </Link>
          <Link to="/download" className="nav-btn-download" id="nav-download-btn">
            <Download size={15} />
            <span>Download</span>
          </Link>
        </div>

        <button
          type="button"
          className="navbar-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))}
          id="nav-mobile-toggle"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <ul className="mobile-links-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `mobile-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-actions">
            <Link to="/os" className="btn btn-secondary" style={{ width: '100%' }}>
              <Compass size={16} />
              Explore
            </Link>
            <Link to="/download" className="btn btn-primary" style={{ width: '100%' }}>
              <Download size={16} />
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
