import { useState } from 'react';
import {
  Gamepad2,
  BrainCircuit,
  ShieldCheck,
  Gauge,
  Sliders,
  Activity,
  Code2,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const CATEGORIES = [
  'All',
  'Gaming',
  'AI',
  'Security',
  'Performance',
  'Customization',
  'System Management',
  'Developer Ecosystem',
];

const FEATURES = [
  {
    category: 'Gaming',
    icon: Gamepad2,
    tone: 'violet',
    title: 'Gaming Mode Profile',
    desc: 'Instant resource isolation that suspends background noise and prioritizes GPU/CPU threads.',
  },
  {
    category: 'Gaming',
    icon: Gamepad2,
    tone: 'violet',
    title: 'Unified Game Library',
    desc: 'Clean, fast launcher view with per-title optimization presets and frame telemetry.',
  },
  {
    category: 'AI',
    icon: BrainCircuit,
    tone: 'cyan',
    title: 'AI Hub Workspace',
    desc: 'Dedicated interface for local inference, prompt workflows, and optional cloud model bridges.',
  },
  {
    category: 'AI',
    icon: BrainCircuit,
    tone: 'cyan',
    title: 'Quick Tools AI Actions',
    desc: 'One-click Chat, Run AI, Optimize, and Screenshot actions directly from the desktop.',
  },
  {
    category: 'Security',
    icon: ShieldCheck,
    tone: 'cyan',
    title: 'ASTEROID Firewall',
    desc: 'Granular per-app network rules and live socket inspection built into the core.',
  },
  {
    category: 'Security',
    icon: ShieldCheck,
    tone: 'cyan',
    title: 'Capability Permissions',
    desc: 'Least-privilege access control for hardware devices, files, and background daemons.',
  },
  {
    category: 'Performance',
    icon: Gauge,
    tone: 'violet',
    title: 'Ultra-Lightweight Footprint',
    desc: 'Minimal idle RAM and CPU usage designed to leave maximum headroom for heavy workloads.',
  },
  {
    category: 'Customization',
    icon: Sliders,
    tone: 'violet',
    title: 'Orbital Glass Shell',
    desc: 'Sleek Cosmic Obsidian workspace with configurable docks, widgets, and keyboard shortcuts.',
  },
  {
    category: 'System Management',
    icon: Activity,
    tone: 'cyan',
    title: 'Live System Telemetry',
    desc: 'Real-time CPU, RAM, GPU, and storage gauges integrated natively into the shell.',
  },
  {
    category: 'Developer Ecosystem',
    icon: Code2,
    tone: 'cyan',
    title: 'First-Class Terminal & SDK',
    desc: 'Modern shell environment, container-ready tooling, and clean system APIs for builders.',
  },
];

export function FeaturesPage() {
  usePageMeta(
    'Features — ASTEROID OS',
    'Visual feature showcase of ASTEROID OS across Gaming, AI, Security, Performance, Customization, System Management, and Developer tools.'
  );
  useScrollReveal('features');

  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? FEATURES
      : FEATURES.filter((f) => f.category === activeCategory);

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-violet)' }}>
            PAGE 06 // FEATURE SHOWCASE
          </span>
          <h1>Every Subsystem Designed With Purpose.</h1>
          <p>
            Filter through the core capabilities of ASTEROID OS across gaming, AI,
            cybersecurity, performance, customization, system management, and developer tooling.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Feature categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className={`glass-panel ${feat.tone === 'cyan' ? 'glass-panel-cyan' : ''} feature-card`}
                >
                  <div className="feature-card-head">
                    <div
                      className="feature-card-icon"
                      style={{
                        background:
                          feat.tone === 'violet'
                            ? 'rgba(147, 51, 255, 0.16)'
                            : 'rgba(0, 200, 255, 0.14)',
                        border:
                          feat.tone === 'violet'
                            ? '1px solid var(--border-violet)'
                            : '1px solid var(--border-cyan)',
                        color:
                          feat.tone === 'violet'
                            ? 'var(--accent-violet)'
                            : 'var(--accent-cyan)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className={`status-tag status-tag-${feat.tone}`}>
                      {feat.category}
                    </span>
                  </div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
