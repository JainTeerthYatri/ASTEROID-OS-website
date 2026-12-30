import { Link } from 'react-router-dom';
import { GitBranch, Terminal, Shield, Cpu } from 'lucide-react';
import { AsteroidLogo } from './AsteroidLogo';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <hr className="cosmic-divider" />
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <Link to="/" aria-label="ASTEROID OS Home">
            <AsteroidLogo size={36} showWordmark={true} showTagline={true} />
          </Link>
          <p className="footer-tagline-main">MORE POWER. LESS OVERHEAD.</p>
          <p className="footer-desc">
            An independent, scratch-built operating system engineered for professional gamers,
            advanced AI workflows, developers, and security-first computing.
          </p>
          <div className="footer-badges">
            <span className="status-tag status-tag-violet">
              <Cpu size={12} /> Active R&amp;D
            </span>
            <span className="status-tag status-tag-cyan">
              <Shield size={12} /> Security-First
            </span>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h3 className="footer-col-title">Ecosystem</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/os">The OS</Link></li>
              <li><Link to="/gaming">Gaming</Link></li>
              <li><Link to="/ai-hub">AI Hub</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Architecture</h3>
            <ul>
              <li><Link to="/security">Security</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/download">Download &amp; Status</Link></li>
              <li><Link to="/community">Community</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Channels</h3>
            <ul>
              <li>
                <a
                  href="https://github.com/JainTeerthYatri/ASTEROID-OS-website"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitBranch size={14} /> GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/JainTeerthYatri/ASTEROID-OS-website/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Terminal size={14} /> Issue Tracker
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="mono-code footer-copyright">
          ASTEROID OS · PLAY. CREATE. CONQUER.
        </p>
        <p className="mono-code footer-status">
          STATUS: PRE-RELEASE ARCHITECTURE &amp; CORE DEVELOPMENT
        </p>
      </div>
    </footer>
  );
}
