import { Shield, Flame, Lock, KeyRound, Network, RefreshCw, FileLock2 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const SECURITY_PILLARS = [
  {
    icon: Flame,
    title: 'ORBITRON Firewall',
    tag: 'NETWORK FILTER',
    desc: 'Stateful packet filtering and per-application outbound rules designed to give users complete visibility and control over every socket.',
  },
  {
    icon: Network,
    title: 'Network Protection',
    tag: 'ISOLATION',
    desc: 'Strict interface hardening, DNS-over-HTTPS/TLS support, and minimal exposed listening ports by default.',
  },
  {
    icon: FileLock2,
    title: 'User Data Protection',
    tag: 'LOCAL FIRST',
    desc: 'Zero forced cloud sync or hidden OS telemetry. Your files, local AI prompts, and system logs remain on your hardware.',
  },
  {
    icon: Lock,
    title: 'Encryption Architecture',
    tag: 'CRYPTOGRAPHY',
    desc: 'Built around industry-standard full-disk encryption and authenticated cryptographic primitives for stored credentials and volumes.',
  },
  {
    icon: Shield,
    title: 'Secure Boot Philosophy',
    tag: 'INTEGRITY',
    desc: 'Designed to verify kernel and bootloader signatures before execution, reducing unauthorized tampering during startup.',
  },
  {
    icon: KeyRound,
    title: 'Permission Management',
    tag: 'LEAST PRIVILEGE',
    desc: 'Granular capability controls for microphone, camera, filesystem paths, and network access on a per-process basis.',
  },
  {
    icon: RefreshCw,
    title: 'Security Updates',
    tag: 'VERIFIED',
    desc: 'Signed, atomic update channels planned so critical patches can be verified and rolled back safely without breaking your workflow.',
  },
];

export function SecurityPage() {
  usePageMeta(
    'Security — ORBITRON OS',
    'Security-first operating system design: ORBITRON Firewall, encryption architecture, permission boundaries, and verified boot principles.'
  );
  useScrollReveal('security');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-cyan)' }}>
            PAGE 05 // CONQUER · CYBERSECURITY
          </span>
          <h1>Hardened Control Without Compromising Speed.</h1>
          <p>
            ORBITRON OS treats security as a foundational engineering discipline.
            Rather than making exaggerated promises, we build around verifiable
            least-privilege isolation, transparent networking, and standard cryptography.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">DEFENSE ARCHITECTURE</span>
            <h2 className="section-title">Seven Layers of System Protection</h2>
          </div>

          <div className="grid-3">
            {SECURITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="glass-panel glass-panel-cyan feature-card reveal">
                  <div className="feature-card-head">
                    <div
                      className="feature-card-icon"
                      style={{
                        background: 'rgba(0, 200, 255, 0.12)',
                        border: '1px solid var(--border-cyan)',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="status-tag status-tag-cyan">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
