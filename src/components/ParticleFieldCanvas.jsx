import { useEffect, useRef } from 'react';

/**
 * Full-screen interactive particle field inspired by generative scroll-reactive WebGL demos.
 * Morphs smoothly between flow streams, orbital vortex, and constellation bursts on scroll
 * while reacting to cursor movement.
 */
export function ParticleFieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const COUNT = isMobile ? 180 : 420;
    const palette = [
      'rgba(255, 51, 31, ',
      'rgba(255, 95, 69, ',
      'rgba(255, 160, 140, ',
      'rgba(255, 255, 255, ',
    ];

    const particles = Array.from({ length: COUNT }, (_, i) => {
      const angle = (i / COUNT) * Math.PI * 2;
      const radius = Math.sqrt(Math.random());
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        size: Math.random() * 1.9 + 0.6,
        alpha: Math.random() * 0.65 + 0.18,
        color: palette[i % palette.length],
        seed: Math.random() * Math.PI * 2,
        angle,
        radius,
        ring: (i % 5) + 1,
      };
    });

    const mouse = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        let tx = p.x;
        let ty = p.y;

        if (scrollProgress < 0.28) {
          // Phase 1 (Hero): sweeping bioluminescent ocean currents
          const waveX = (i / COUNT) * width;
          const stream = Math.floor(i % 4);
          const streamY =
            height * (0.22 + stream * 0.18) +
            Math.sin(waveX * 0.0045 + time * 1.4 + stream) * (minDim * 0.14) +
            Math.cos(p.seed + time) * 28;
          tx = (waveX + time * 35 * (stream % 2 === 0 ? 1 : -0.6)) % width;
          if (tx < 0) tx += width;
          ty = streamY;
        } else if (scrollProgress < 0.58) {
          // Phase 2 (About & Editorial): orbital vortex / 3D sphere illusion
          const orbitSpeed = time * (0.35 + p.ring * 0.08);
          const a = p.angle + orbitSpeed;
          const r = minDim * (0.16 + p.radius * 0.28);
          tx = cx + Math.cos(a) * r * (1.15 + 0.15 * Math.sin(time + p.seed));
          ty = cy + Math.sin(a) * r * 0.68 + Math.cos(a * 2 + time) * 24;
        } else if (scrollProgress < 0.82) {
          // Phase 3 (Services & Showreel): expanding galaxy burst
          const burstR = minDim * (0.12 + p.radius * 0.44);
          const a = p.angle - time * 0.22 + Math.sin(time + p.seed) * 0.15;
          tx = cx + Math.cos(a) * burstR;
          ty = cy + Math.sin(a) * burstR;
        } else {
          // Phase 4 (Portfolio & Footer): serene drifting crimson dust
          const driftX = (p.seed / (Math.PI * 2)) * width + Math.sin(time * 0.7 + p.seed) * 60;
          const driftY = ((i / COUNT) * height + time * 24) % height;
          tx = ((driftX % width) + width) % width;
          ty = driftY;
        }

        // Smooth spring toward target position
        p.vx += (tx - p.x) * 0.032;
        p.vy += (ty - p.y) * 0.032;

        // Interactive cursor swirl & repulsion
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const influence = isMobile ? 90 : 150;
          if (distSq < influence * influence && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / influence) * 2.8;
            // Radial push + slight tangential swirl
            p.vx += (dx / dist) * force - (dy / dist) * force * 0.45;
            p.vy += (dy / dist) * force + (dx / dist) * force * 0.45;
          }
        }

        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const twinkle = 0.7 + 0.3 * Math.sin(time * 3 + p.seed);
        ctx.fillStyle = `${p.color}${(p.alpha * twinkle).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
