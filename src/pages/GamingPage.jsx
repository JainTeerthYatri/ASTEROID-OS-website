import { Gamepad2, Zap, Library, Monitor, Gauge, Sparkles, Radio } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const GAMING_PILLARS = [
  {
    icon: Zap,
    title: 'Dedicated Gaming Mode',
    tag: 'VIOLET CORE',
    desc: 'One-click isolation suspends non-essential background tasks, locks CPU boost states, and routes I/O priority directly to your active game.',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    tag: 'LOW LATENCY',
    desc: 'Reduced kernel scheduling jitter and lean memory management preserve frame-time consistency during intense competitive matches.',
  },
  {
    icon: Library,
    title: 'Unified Game Library',
    tag: 'ORBITRON SHELL',
    desc: 'Access installed titles, launch profiles, and per-game optimization presets from a sleek, controller-ready orbital library.',
  },
  {
    icon: Monitor,
    title: 'Graphics & Hardware Compatibility',
    tag: 'VULKAN / GPU',
    desc: 'Architected around modern Vulkan rendering pipelines, high-refresh-rate displays, and direct GPU compute acceleration.',
  },
  {
    icon: Gamepad2,
    title: 'Low-Overhead Philosophy',
    tag: 'LESS OVERHEAD',
    desc: 'No forced telemetry overlays, no background update reboots mid-match, and no bloated consumer services competing for VRAM.',
  },
  {
    icon: Radio,
    title: 'Smooth Gaming Ecosystem',
    tag: 'PERIPHERALS',
    desc: 'Designed for high-polling-rate mice, mechanical keyboards, low-latency audio routing, and seamless multi-monitor setups.',
  },
];

export function GamingPage() {
  usePageMeta(
    'Gaming — ORBITRON OS',
    'Elite low-overhead gaming architecture with Gaming Mode, unified Game Library, and deterministic frame-time optimization.'
  );
  useScrollReveal('gaming');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-violet)' }}>
            PAGE 03 // PLAY · GAMING ECOSYSTEM
          </span>
          <h1>
            Engineered for{' '}
            <span style={{ color: 'var(--accent-violet)' }}>Zero-Compromise</span> Gaming.
          </h1>
          <p>
            Every millisecond matters. ORBITRON OS puts Orbitron Violet performance controls
            at the center of your rig — stripping away OS overhead so your GPU and CPU
            deliver pure, uninterrupted frame rates.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="section-header violet-accent reveal">
            <span className="mono-label">GAMING ARCHITECTURE</span>
            <h2 className="section-title">Built for Competitive Precision</h2>
          </div>

          <div className="grid-3">
            {GAMING_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="glass-panel feature-card reveal">
                  <div className="feature-card-head">
                    <div
                      className="feature-card-icon"
                      style={{
                        background: 'rgba(147, 51, 255, 0.16)',
                        border: '1px solid var(--border-violet)',
                        color: 'var(--accent-violet)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="status-tag status-tag-violet">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-compact">
        <div className="container">
          <div
            className="glass-panel reveal"
            style={{
              padding: '32px',
              borderColor: 'var(--border-violet)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="mono-label" style={{ color: 'var(--accent-violet)', display: 'block', marginBottom: '10px' }}>
                <Sparkles size={13} style={{ display: 'inline', marginRight: '6px' }} />
                ORBITRON SHELL · GAME LIBRARY &amp; TELEMETRY
              </span>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>
                Live System Performance Overlay
              </h2>
              <p className="section-subtitle">
                Monitor CPU, RAM, and GPU load directly from the desktop shell without heavy
                third-party overlays. Toggle Gaming Mode directly from the top bar.
              </p>
            </div>
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-violet)' }}>
              <img
                src="/assets/main_screen.png"
                alt="ORBITRON OS Desktop UI highlighting Gaming Mode and Game Library"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
