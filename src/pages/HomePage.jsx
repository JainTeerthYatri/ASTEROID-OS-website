import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Gamepad2,
  BrainCircuit,
  ShieldCheck,
  Cpu,
  Layers,
  Terminal,
  Zap,
} from 'lucide-react';
import { AsteroidLogo } from '../components/AsteroidLogo';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HomePage.css';

export function HomePage() {
  usePageMeta(
    'ASTEROID OS — The Next Evolution of Computing',
    'An independent, scratch-built operating system engineered for professional gamers, advanced AI users, and security-first performance.'
  );
  useScrollReveal('home');

  const [previewMode, setPreviewMode] = useState('desktop');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 6, y: px * 7 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-brand-lockup">
              <AsteroidLogo size={42} showWordmark={true} showTagline={true} />
            </div>

            <h1 className="hero-title">
              THE NEXT EVOLUTION OF{' '}
              <span className="hero-title-accent">COMPUTING.</span>
            </h1>

            <p className="hero-subtitle">
              Engineered for gamers. Empowered by AI. Designed for performance.
              An independent, scratch-built operating system built around one rule:
              <strong style={{ color: 'var(--text-stellar)' }}> MORE POWER. LESS OVERHEAD.</strong>
            </p>

            <div className="hero-ctas">
              <Link to="/os" className="btn btn-primary" id="hero-explore-btn">
                EXPLORE ASTEROID OS
                <ArrowRight size={17} />
              </Link>
              <Link to="/features" className="btn btn-secondary" id="hero-features-btn">
                DISCOVER FEATURES
              </Link>
            </div>

            <div className="hero-telemetry">
              <div className="hero-stat">
                <span className="hero-stat-label">Philosophy</span>
                <span className="hero-stat-value">PLAY · CREATE · CONQUER</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-label">Architecture</span>
                <span className="hero-stat-value">Scratch-Built Core</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-label">Status</span>
                <span className="hero-stat-value" style={{ color: 'var(--accent-cyan)' }}>
                  Active Development
                </span>
              </div>
            </div>
          </div>

          {/* 3D Futuristic OS Desktop Preview */}
          <div
            className="hero-preview-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <div
              className="os-preview-card animate-float"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="os-preview-topbar">
                <div className="os-preview-dots" aria-hidden="true">
                  <span className="os-dot os-dot-violet" />
                  <span className="os-dot os-dot-cyan" />
                  <span className="os-dot os-dot-stellar" />
                </div>

                <div className="os-preview-tabs" role="tablist" aria-label="OS Preview Screen">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'desktop'}
                    className={`os-preview-tab ${previewMode === 'desktop' ? 'is-active' : ''}`}
                    onClick={() => setPreviewMode('desktop')}
                    id="preview-tab-desktop"
                  >
                    Desktop UI
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'boot'}
                    className={`os-preview-tab ${previewMode === 'boot' ? 'is-active' : ''}`}
                    onClick={() => setPreviewMode('boot')}
                    id="preview-tab-boot"
                  >
                    Boot Sequence
                  </button>
                </div>
              </div>

              <div className="os-preview-viewport">
                <img
                  src={
                    previewMode === 'desktop'
                      ? '/assets/main_screen.png'
                      : '/assets/boot_screen.png'
                  }
                  alt={
                    previewMode === 'desktop'
                      ? 'ASTEROID OS Desktop Environment showing System Performance, AI Hub assistant, Quick Tools, and Game Library'
                      : 'ASTEROID OS Boot Screen with orbital infinity ring and Initializing Your Universe progress'
                  }
                  className="os-preview-img"
                />
              </div>

              <div className="os-preview-caption">
                <span>
                  {previewMode === 'desktop'
                    ? 'ASTEROID SHELL // GAMING MODE + AI HUB'
                    : 'BOOTLOADER // INITIALIZING YOUR UNIVERSE'}
                </span>
                <span style={{ color: 'var(--accent-cyan)' }}>CONCEPT &amp; UI PREVIEW</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="cosmic-divider" />

      {/* CORE ECOSYSTEM INTRODUCTIONS */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">THREE PILLARS OF ASTEROID OS</span>
            <h2 className="section-title">Play. Create. Conquer.</h2>
            <p className="section-subtitle">
              Every subsystem in ASTEROID OS is architected to eliminate background bloat,
              prioritize deterministic frame pacing, and integrate native AI and security controls.
            </p>
          </div>

          <div className="grid-3">
            <article className="glass-panel pillar-card reveal">
              <div className="pillar-icon pillar-icon-violet">
                <Gamepad2 size={22} />
              </div>
              <span className="status-tag status-tag-violet" style={{ marginBottom: '12px' }}>
                PLAY · GAMING
              </span>
              <h3>Low-Overhead Gaming</h3>
              <p>
                Dedicated Gaming Mode isolates background daemons, prioritizes GPU/CPU
                scheduling, and unifies your titles inside a fast, distraction-free Game Library.
              </p>
              <Link to="/gaming" className="pillar-link violet">
                Explore Gaming <ArrowRight size={14} />
              </Link>
            </article>

            <article className="glass-panel glass-panel-cyan pillar-card reveal">
              <div className="pillar-icon pillar-icon-cyan">
                <BrainCircuit size={22} />
              </div>
              <span className="status-tag status-tag-cyan" style={{ marginBottom: '12px' }}>
                CREATE · AI HUB
              </span>
              <h3>Advanced AI Ecosystem</h3>
              <p>
                A unified AI Hub designed for local model execution, cloud orchestration,
                developer workflows, and intelligent system assistance without intrusive telemetry.
              </p>
              <Link to="/ai-hub" className="pillar-link">
                Explore AI Hub <ArrowRight size={14} />
              </Link>
            </article>

            <article className="glass-panel pillar-card reveal">
              <div className="pillar-icon pillar-icon-stellar">
                <ShieldCheck size={22} />
              </div>
              <span className="status-tag status-tag-neutral" style={{ marginBottom: '12px' }}>
                CONQUER · SECURITY
              </span>
              <h3>Security-First Foundation</h3>
              <p>
                ASTEROID Firewall, strict permission boundaries, encrypted storage architecture,
                and verified boot principles built into the OS rather than bolted on later.
              </p>
              <Link to="/security" className="pillar-link">
                Explore Security <ArrowRight size={14} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* LIGHTWEIGHT OS PHILOSOPHY & HIGHLIGHTS */}
      <section className="section-compact">
        <div className="container">
          <div className="glass-panel philosophy-panel reveal">
            <div>
              <span className="mono-label" style={{ color: 'var(--accent-violet)', display: 'block', marginBottom: '10px' }}>
                LIGHTWEIGHT OS PHILOSOPHY
              </span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}>
                Zero Bloatware. Maximum Control.
              </h2>
              <p className="section-subtitle" style={{ marginBottom: '24px' }}>
                Modern operating systems waste gigabytes of RAM and CPU cycles on telemetry,
                adware, and legacy services. ASTEROID OS strips computing back to raw speed,
                clean interfaces, and transparent system control.
              </p>
              <Link to="/os" className="btn btn-ghost">
                Read Architecture Overview <ArrowRight size={16} />
              </Link>
            </div>

            <ul className="philosophy-list">
              <li className="philosophy-item">
                <Cpu size={20} style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Minimal Memory Footprint</strong>
                  <span>Lean core services leave maximum RAM and VRAM for games and AI models.</span>
                </div>
              </li>
              <li className="philosophy-item">
                <Zap size={20} style={{ color: 'var(--accent-violet)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Deterministic Scheduling</strong>
                  <span>Low-latency input and frame delivery designed for competitive workloads.</span>
                </div>
              </li>
              <li className="philosophy-item">
                <Layers size={20} style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Modular Subsystem Design</strong>
                  <span>Clean separation between kernel, graphics stack, AI runtime, and user shell.</span>
                </div>
              </li>
              <li className="philosophy-item">
                <Terminal size={20} style={{ color: 'var(--text-stellar)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Built for Power Users</strong>
                  <span>First-class terminal, system telemetry, and developer-friendly tooling.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS */}
      <section className="section-compact">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">PRODUCT HIGHLIGHTS</span>
            <h2 className="section-title">Engineered Targets. Real Foundations.</h2>
            <p className="section-subtitle">
              Designed from the ground up to stay dramatically lighter than mainstream
              desktop operating systems while delivering gaming speed and AI readiness.
            </p>
          </div>

          <div className="grid-4 reveal">
            <article className="glass-panel" style={{ padding: '24px' }}>
              <span className="mono-label" style={{ color: 'var(--accent-violet)', display: 'block', marginBottom: '8px' }}>
                IDLE MEMORY TARGET
              </span>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '8px' }}>&le; 500 MB</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Preferred idle RAM footprint (1 GB ceiling), leaving maximum memory for games and models.
              </p>
            </article>

            <article className="glass-panel glass-panel-cyan" style={{ padding: '24px' }}>
              <span className="mono-label" style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '8px' }}>
                BASE STORAGE TARGET
              </span>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '8px' }}>&le; 12 GB</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Compact base OS installation target with 8 GB minimum system RAM specification.
              </p>
            </article>

            <article className="glass-panel" style={{ padding: '24px' }}>
              <span className="mono-label" style={{ color: 'var(--accent-violet)', display: 'block', marginBottom: '8px' }}>
                KERNEL FOUNDATION
              </span>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '8px' }}>Scratch C</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Independent x86_64 C kernel — not Linux — with custom VMM, scheduler, and drivers.
              </p>
            </article>

            <article className="glass-panel glass-panel-cyan" style={{ padding: '24px' }}>
              <span className="mono-label" style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '8px' }}>
                NETWORK &amp; CRYPTO
              </span>
              <h3 style={{ fontSize: '1.7rem', marginBottom: '8px' }}>TLS 1.3</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Stateful ASTEROID Firewall, OpenSSL 3.5.10 Ring 3 BIO, Roughtime, and strict X.509/CRL.
              </p>
            </article>
          </div>

          <div
            className="glass-panel reveal"
            style={{
              marginTop: '24px',
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px',
              alignItems: 'center',
              borderColor: 'var(--border-cyan)',
            }}
          >
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-violet)' }}>
              <img
                src="/assets/boot_screen.png"
                alt="ASTEROID OS infinity orbital boot sequence"
                loading="lazy"
              />
            </div>
            <div>
              <span className="mono-label" style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '8px' }}>
                BOOT EXPERIENCE &amp; HYBRID AI
              </span>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '10px' }}>
                Orbital Boot. Instant Clarity.
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '18px' }}>
                From the infinity-inspired boot sequence to the 3D glassmorphic desktop,
                ASTEROID OS pairs integrated Intel/UHD-class graphics support with
                local and online AI execution paths.
              </p>
              <Link to="/features" className="btn btn-secondary">
                Explore All Features <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="container">
          <div className="glass-panel final-cta-box reveal">
            <span className="mono-label" style={{ color: 'var(--accent-cyan)' }}>
              THIS IS A NEW UNIVERSE OF COMPUTING
            </span>
            <h2>Ready to Explore ASTEROID OS?</h2>
            <p>
              Follow our active engineering milestones, inspect the system architecture,
              or join the developer community shaping ASTEROID OS.
            </p>
            <div className="final-cta-actions">
              <Link to="/download" className="btn btn-primary">
                Check Release Status
              </Link>
              <Link to="/community" className="btn btn-secondary">
                Join Community
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
