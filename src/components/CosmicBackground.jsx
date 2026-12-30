import { useEffect, useRef } from 'react';
import './CosmicBackground.css';

export function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let stars = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 14000), 110);
      stars = Array.from({ length: count }, () => {
        const tone = Math.random();
        let color = '232, 237, 255'; // Stellar White
        if (tone > 0.78) color = '0, 200, 255'; // Plasma Cyan
        else if (tone > 0.56) color = '147, 51, 255'; // Asteroid Violet

        return {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 1.4 + 0.4,
          alpha: Math.random() * 0.55 + 0.2,
          speedY: (Math.random() * 0.14 + 0.03) * (prefersReducedMotion ? 0 : 1),
          color,
        };
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.y -= s.speedY;
        if (s.y < -4) {
          s.y = window.innerHeight + 4;
          s.x = Math.random() * window.innerWidth;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="cosmic-backdrop" aria-hidden="true">
      <div className="cosmic-nebula cosmic-nebula-violet" />
      <div className="cosmic-nebula cosmic-nebula-cyan" />
      <div className="cosmic-orbital-ring" />
      <canvas ref={canvasRef} className="cosmic-canvas" />
    </div>
  );
}
