import { Cpu, Layers, Gauge, HardDrive, Shield, GitBranch } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const ARCHITECTURE_MODULES = [
  {
    icon: Cpu,
    title: 'Kernel Architecture',
    status: 'In Active Development',
    statusTone: 'cyan',
    desc: 'Scratch-built low-overhead kernel design focused on deterministic task scheduling, minimal context-switch latency, and clean hardware abstraction.',
  },
  {
    icon: Layers,
    title: 'Lightweight System Design',
    status: 'Core Architecture',
    statusTone: 'violet',
    desc: 'Stripped of legacy background services, ad telemetry, and bloated daemons so system memory and CPU cycles remain dedicated to active workloads.',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    status: 'In Active Development',
    statusTone: 'cyan',
    desc: 'Real-time CPU/GPU resource prioritization profiles that dynamically allocate compute headroom for competitive gaming or heavy AI inference.',
  },
  {
    icon: HardDrive,
    title: 'Hardware Compatibility',
    status: 'Planned Milestone',
    statusTone: 'neutral',
    desc: 'Targeting modern x86_64 systems (8 GB min RAM, 12 GB max base storage target, ≤500 MB preferred idle RAM), NVMe storage, and integrated Intel/UHD-class + Vulkan graphics.',
  },
  {
    icon: Shield,
    title: 'Security-First Architecture',
    status: 'Core Architecture',
    statusTone: 'violet',
    desc: 'Capability-based process isolation, strict permission boundaries, and integrated ASTEROID Firewall enforcement at the system layer.',
  },
  {
    icon: GitBranch,
    title: 'Modular User Shell',
    status: 'UI Prototype Ready',
    statusTone: 'cyan',
    desc: 'Hardware-accelerated glassmorphic desktop environment with orbital dock navigation, live system telemetry, and unified quick tools.',
  },
];

const ROADMAP = [
  {
    phase: 'PHASE 01 · FOUNDATION',
    title: 'Bootloader, Kernel Core & Memory Manager',
    desc: 'Bare-metal boot sequence, memory paging, interrupt handling, and core process scheduler.',
    badge: 'In Progress',
    tone: 'cyan',
  },
  {
    phase: 'PHASE 02 · SHELL & GRAPHICS',
    title: 'ASTEROID Compositor & Desktop Environment',
    desc: 'Orbital shell UI, system performance monitor widgets, and hardware-accelerated display pipeline.',
    badge: 'UI Designed / Building',
    tone: 'violet',
  },
  {
    phase: 'PHASE 03 · GAMING & AI RUNTIME',
    title: 'Gaming Mode & Local AI Execution Layer',
    desc: 'Low-overhead game launcher integration, GPU priority scheduling, and local inference runtime.',
    badge: 'Planned',
    tone: 'neutral',
  },
  {
    phase: 'PHASE 04 · PUBLIC ALPHA',
    title: 'Hardware Testing & Community ISO Release',
    desc: 'Verified x86_64 live image, cryptographic checksums, and public developer SDK.',
    badge: 'Planned',
    tone: 'neutral',
  },
];

export function TheOSPage() {
  usePageMeta(
    'The OS — ASTEROID OS Architecture & Philosophy',
    'Explore the scratch-built kernel architecture, lightweight design, hardware targets, and transparent development roadmap of ASTEROID OS.'
  );
  useScrollReveal('the-os');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-cyan)' }}>
            PAGE 02 // SYSTEM ARCHITECTURE
          </span>
          <h1>Built From Scratch for Pure Performance.</h1>
          <p>
            ASTEROID OS is an independent operating system engineered from the ground up.
            Below we clearly distinguish our active core architecture from upcoming planned
            milestones — no exaggerated claims, just transparent engineering.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">ARCHITECTURAL PILLARS</span>
            <h2 className="section-title">Core Subsystems &amp; Status</h2>
          </div>

          <div className="grid-3">
            {ARCHITECTURE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article key={mod.title} className="glass-panel feature-card reveal">
                  <div className="feature-card-head">
                    <div
                      className="feature-card-icon"
                      style={{
                        background:
                          mod.statusTone === 'violet'
                            ? 'rgba(147, 51, 255, 0.16)'
                            : 'rgba(0, 200, 255, 0.14)',
                        border:
                          mod.statusTone === 'violet'
                            ? '1px solid var(--border-violet)'
                            : '1px solid var(--border-cyan)',
                        color:
                          mod.statusTone === 'violet'
                            ? 'var(--accent-violet)'
                            : 'var(--accent-cyan)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className={`status-tag status-tag-${mod.statusTone}`}>
                      {mod.status}
                    </span>
                  </div>
                  <h3>{mod.title}</h3>
                  <p>{mod.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-compact">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">TRANSPARENT ENGINEERING</span>
            <h2 className="section-title">Development Roadmap</h2>
            <p className="section-subtitle">
              Implemented capabilities and architectural foundations are tracked separately
              from future roadmap milestones.
            </p>
          </div>

          <div className="roadmap-list">
            {ROADMAP.map((item) => (
              <div key={item.phase} className="glass-panel roadmap-item reveal">
                <div>
                  <span
                    className="mono-label"
                    style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '6px' }}
                  >
                    {item.phase}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className={`status-tag status-tag-${item.tone}`} style={{ flexShrink: 0 }}>
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
