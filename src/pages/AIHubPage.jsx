import { Bot, Cpu, Cloud, Code2, Terminal, Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

const AI_MODULES = [
  {
    icon: Bot,
    title: 'ASTEROID AI Assistant',
    status: 'UI Designed / In R&D',
    desc: 'Context-aware desktop companion engineered to answer technical queries, summarize logs, and launch system workflows from the orbital shell.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Productivity',
    status: 'Planned Integration',
    desc: 'Streamlined document drafting, code scaffolding, and workspace automation embedded directly into Quick Tools.',
  },
  {
    icon: Cpu,
    title: 'Local AI Execution',
    status: 'Architecture Target',
    desc: 'Designed for quantized local LLM and vision model inference using your own GPU VRAM and system RAM — keeping sensitive prompts offline.',
  },
  {
    icon: Cloud,
    title: 'Cloud AI Integration',
    status: 'Optional & Explicit',
    desc: 'Clean API bridge architecture for connecting frontier cloud models when heavier reasoning is needed, strictly under user-controlled keys.',
  },
  {
    icon: Code2,
    title: 'AI Development Tools',
    status: 'Planned SDK',
    desc: 'Native Python, C++, and GPU compute environment templates so AI engineers can spin up training or inference pipelines cleanly.',
  },
  {
    icon: Terminal,
    title: 'Intelligent System Assistance',
    status: 'In Design',
    desc: 'Natural-language diagnostics and safe, user-confirmed command suggestions for troubleshooting system performance and network state.',
  },
];

export function AIHubPage() {
  usePageMeta(
    'AI Hub — ASTEROID OS',
    'Explore the Plasma Cyan AI Hub architecture of ASTEROID OS: local AI execution, cloud integration, and developer-first AI workspaces.'
  );
  useScrollReveal('ai-hub');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-cyan)' }}>
            PAGE 04 // CREATE · AI HUB
          </span>
          <h1>
            Native Intelligence in{' '}
            <span style={{ color: 'var(--accent-cyan)' }}>Plasma Cyan</span>.
          </h1>
          <p>
            ASTEROID OS is designed for AI engineers, creators, and power users.
            Our AI Hub architecture unites local model execution and optional cloud
            workflows — with full transparency on what is in design versus active development.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="mono-label">AI WORKSPACE ARCHITECTURE</span>
            <h2 className="section-title">Local Power Meets Modular Intelligence</h2>
            <p className="section-subtitle">
              Note: AI Hub subsystems are currently in active architecture and prototype
              development. Capabilities below represent our verified engineering blueprint
              and are not claimed as shipped production features yet.
            </p>
          </div>

          <div className="grid-3">
            {AI_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article key={mod.title} className="glass-panel glass-panel-cyan feature-card reveal">
                  <div className="feature-card-head">
                    <div
                      className="feature-card-icon"
                      style={{
                        background: 'rgba(0, 200, 255, 0.14)',
                        border: '1px solid var(--border-cyan)',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="status-tag status-tag-cyan">{mod.status}</span>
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
          <div className="terminal-box reveal" aria-label="AI Hub Architecture Blueprint">
            <div><span className="terminal-prompt">asteroid@ai-hub</span>:~$ <span className="terminal-cmd">ai-runtime --inspect-architecture</span></div>
            <div>[INFO] Runtime Mode     : Hybrid (Local VRAM Priority + Explicit Cloud Bridge)</div>
            <div>[INFO] Privacy Boundary : Zero background prompt telemetry</div>
            <div>[INFO] Workspace Target : Python 3.12 · CUDA/Vulkan Compute · Local Model Cache</div>
            <div>[STAT] Build Phase      : Active Architecture &amp; Shell Prototype</div>
          </div>
        </div>
      </section>
    </div>
  );
}
