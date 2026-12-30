import { Link } from 'react-router-dom';
import { GitBranch, BookOpen, MessageSquareCode, GitPullRequest, ExternalLink, Terminal } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const CONTRIBUTION_AREAS = [
  {
    title: 'Kernel & Systems Engineering',
    tag: 'C / RUST / ASM',
    desc: 'Memory management, scheduler tuning, driver interfaces, and low-latency I/O pipelines.',
  },
  {
    title: 'Graphics & Orbital Shell UI',
    tag: 'COMPOSITOR / UI',
    desc: 'Hardware-accelerated glassmorphism, Gaming Mode overlays, and responsive shell widgets.',
  },
  {
    title: 'AI Runtime & Developer SDK',
    tag: 'PYTHON / GPU',
    desc: 'Local inference optimization, model management, and developer workspace tooling.',
  },
  {
    title: 'Security Auditing & Testing',
    tag: 'FIREWALL / CRYPTO',
    desc: 'Firewall rule verification, permission boundary testing, and reproducible build checks.',
  },
];

export function CommunityPage() {
  usePageMeta(
    'Community — ASTEROID OS',
    'Connect with the ASTEROID OS developer community, explore our GitHub repository, read architecture documentation, and contribute.'
  );
  useScrollReveal('community');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-violet)' }}>
            PAGE 08 // ECOSYSTEM &amp; CONTRIBUTORS
          </span>
          <h1>Built With Gamers, AI Engineers &amp; Systems Builders.</h1>
          <p>
            ASTEROID OS is an independent project driven by engineering transparency.
            Track development updates, browse our repositories, report issues, or
            contribute to the next generation of high-performance computing.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: '56px' }}>
            <article className="glass-panel feature-card reveal">
              <div className="feature-card-head">
                <div
                  className="feature-card-icon"
                  style={{
                    background: 'rgba(147, 51, 255, 0.16)',
                    border: '1px solid var(--border-violet)',
                    color: 'var(--accent-violet)',
                  }}
                >
                  <GitBranch size={20} />
                </div>
                <span className="status-tag status-tag-violet">SOURCE</span>
              </div>
              <h3>GitHub Repository</h3>
              <p>
                Inspect project updates, follow commits, and star the official repository
                under JainTeerthYatri.
              </p>
              <a
                href="https://github.com/JainTeerthYatri/ASTEROID-OS-website"
                target="_blank"
                rel="noopener noreferrer"
                className="pillar-link violet"
                style={{ marginTop: 'auto' }}
              >
                Open GitHub <ExternalLink size={14} />
              </a>
            </article>

            <article className="glass-panel glass-panel-cyan feature-card reveal">
              <div className="feature-card-head">
                <div
                  className="feature-card-icon"
                  style={{
                    background: 'rgba(0, 200, 255, 0.14)',
                    border: '1px solid var(--border-cyan)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  <BookOpen size={20} />
                </div>
                <span className="status-tag status-tag-cyan">DOCS</span>
              </div>
              <h3>Architecture Documentation</h3>
              <p>
                Review our OS subsystem breakdown, security model, and hardware targets
                directly on the site.
              </p>
              <Link to="/os" className="pillar-link" style={{ marginTop: 'auto' }}>
                Read System Docs
              </Link>
            </article>

            <article className="glass-panel feature-card reveal">
              <div className="feature-card-head">
                <div
                  className="feature-card-icon"
                  style={{
                    background: 'rgba(232, 237, 255, 0.08)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-stellar)',
                  }}
                >
                  <MessageSquareCode size={20} />
                </div>
                <span className="status-tag status-tag-neutral">SUPPORT</span>
              </div>
              <h3>Feedback &amp; Issue Tracker</h3>
              <p>
                Share feature proposals, report bugs, or start technical discussions via
                GitHub Issues.
              </p>
              <a
                href="https://github.com/JainTeerthYatri/ASTEROID-OS-website/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="pillar-link"
                style={{ marginTop: 'auto' }}
              >
                Open Issues <ExternalLink size={14} />
              </a>
            </article>
          </div>

          <div className="section-header reveal">
            <span className="mono-label">CONTRIBUTION OPPORTUNITIES</span>
            <h2 className="section-title">Where Builders Can Help</h2>
          </div>

          <div className="grid-2">
            {CONTRIBUTION_AREAS.map((area) => (
              <article key={area.title} className="glass-panel feature-card reveal">
                <div className="feature-card-head">
                  <GitPullRequest size={19} style={{ color: 'var(--accent-cyan)' }} />
                  <span className="status-tag status-tag-cyan">{area.tag}</span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.desc}</p>
              </article>
            ))}
          </div>

          <div className="glass-panel reveal" style={{ marginTop: '40px', padding: '28px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div className="mono-label" style={{ color: 'var(--accent-cyan)', marginBottom: '6px' }}>
                <Terminal size={13} style={{ display: 'inline', marginRight: '6px' }} />
                DEVELOPER UPDATES
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>
                Follow milestone progress and release announcements in our public repository.
              </p>
            </div>
            <Link to="/download" className="btn btn-primary">
              View Release Status
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
