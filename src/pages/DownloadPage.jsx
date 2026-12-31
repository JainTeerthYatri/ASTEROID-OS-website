import { Link } from 'react-router-dom';
import { HardDrive, ShieldCheck, ExternalLink, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Pages.css';

export function DownloadPage() {
  usePageMeta(
    'Download & Release Status — ORBITRON OS',
    'Official ORBITRON OS release status, target system requirements, installation workflow, and cryptographic verification policy.'
  );
  useScrollReveal('download');

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="mono-label" style={{ color: 'var(--accent-cyan)' }}>
            PAGE 07 // RELEASES &amp; VERIFICATION
          </span>
          <h1>Download &amp; Release Status</h1>
          <p>
            We publish only verified, signed builds. ORBITRON OS is currently in active
            pre-release engineering — no fabricated version numbers or placeholder ISO
            downloads are listed here.
          </p>
        </div>
      </section>

      <hr className="cosmic-divider" />

      <section className="section">
        <div className="container">
          {/* Honest Development Status Banner */}
          <div
            className="glass-panel reveal"
            style={{
              padding: '32px',
              borderColor: 'var(--border-violet)',
              marginBottom: '36px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
              <span className="status-tag status-tag-violet">
                <Info size={13} /> DEVELOPMENT STATUS: PRE-RELEASE
              </span>
              <span className="mono-code" style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                PUBLIC ISO BUILDS: NOT YET PUBLISHED
              </span>
            </div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>
              No Public Binary Release Available Yet
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '22px', maxWidth: '780px' }}>
              ORBITRON OS is being built from scratch. Once the core kernel, compositor,
              and installer pass internal stability and security checks, signed x86_64 images
              and SHA-256 checksums will be published here and on GitHub Releases.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="https://github.com/JainTeerthYatri/ASTEROID-OS"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Follow ORBITRON OS on GitHub <ExternalLink size={15} />
              </a>
              <Link to="/os" className="btn btn-secondary">
                Inspect Architecture Roadmap
              </Link>
            </div>
          </div>

          {/* Target System Requirements */}
          <div className="section-header reveal" style={{ marginBottom: '24px' }}>
            <span className="mono-label">HARDWARE TARGETS</span>
            <h2 className="section-title">Target System Requirements</h2>
          </div>

          <div className="glass-panel spec-table-wrap reveal" style={{ marginBottom: '48px' }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Subsystem</th>
                  <th>Minimum Target</th>
                  <th>Recommended (Gaming + Local AI)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Architecture</strong></td>
                  <td>x86_64 (64-bit, UEFI)</td>
                  <td>x86_64 Modern Multi-Core (AVX2+)</td>
                </tr>
                <tr>
                  <td><strong>Processor</strong></td>
                  <td>4-Core CPU @ 2.5 GHz+</td>
                  <td>8-Core+ High-Clock Gaming / Workstation CPU</td>
                </tr>
                <tr>
                  <td><strong>Memory (RAM)</strong></td>
                  <td>8 GB DDR4</td>
                  <td>16 GB – 32 GB+ DDR4/DDR5</td>
                </tr>
                <tr>
                  <td><strong>Graphics (GPU)</strong></td>
                  <td>Vulkan 1.2 Capable GPU (4 GB VRAM)</td>
                  <td>Dedicated GPU with 8 GB+ VRAM for Local AI</td>
                </tr>
                <tr>
                  <td><strong>Storage</strong></td>
                  <td>32 GB SSD / NVMe</td>
                  <td>128 GB+ PCIe NVMe SSD</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Installation & Verification Policy */}
          <div className="grid-2">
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
                  <HardDrive size={20} />
                </div>
                <span className="status-tag status-tag-violet">PLANNED WORKFLOW</span>
              </div>
              <h3>Installation Instructions</h3>
              <p>
                Future public alpha builds will ship as a bootable UEFI live image.
                Users will verify the image checksum, flash it to a USB drive, boot into
                the ORBITRON live environment, and run the guided partition &amp; encryption setup.
              </p>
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
                  <ShieldCheck size={20} />
                </div>
                <span className="status-tag status-tag-cyan">INTEGRITY POLICY</span>
              </div>
              <h3>Verification &amp; Checksums</h3>
              <p>
                Every official ORBITRON OS image will be accompanied by a published SHA-256
                checksum and cryptographic signature so you can verify file authenticity
                before booting on bare metal.
              </p>
            </article>
          </div>

          <div className="terminal-box reveal" style={{ marginTop: '28px' }}>
            <div><span className="terminal-prompt">$</span> <span className="terminal-cmd">sha256sum -c ORBITRON-OS-&lt;release&gt;.iso.sha256</span></div>
            <div style={{ color: 'var(--text-muted)' }}># Example verification command — official checksums will be published alongside our first public release.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
