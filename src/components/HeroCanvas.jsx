import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // Use willReadFrequently: false — we only write
    const ctx = canvas.getContext('2d', { willReadFrequently: false });
    let W, H, raf, t = 0;
    let mouse = { x: 0, y: 0 };

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

    // ── Particles: reduced 90 → 65 for lower O(n²) connection cost
    const pts = Array.from({ length: 65 }, () => ({
      x:  Math.random() * 1920,
      y:  Math.random() * 1080,
      vx: (Math.random() - .5) * .18,   // slower base speed
      vy: (Math.random() - .5) * .18,
      r:  Math.random() * 1.1 + .3,
      a:  Math.random() * .4  + .07,
    }));

    // ── Floating spheres — halved orbit speed for smoothness
    const spheres = Array.from({ length: 5 }, (_, i) => ({
      x:     Math.random() * 1920,
      y:     Math.random() * 1080,
      r:     40 + i * 30,
      speed: .00015 + i * .00005,   // ½ original speed
      phase: Math.random() * Math.PI * 2,
    }));

    // Pre-compute squared connection threshold to avoid sqrt in inner loop
    const CONNECT_DIST_SQ = 80 * 80;
    const REPEL_DIST_SQ   = 90 * 90;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // ── Grid — draw only every 3 frames (it's static visually)
      if (t % 3 === 0) {
        ctx.strokeStyle = 'rgba(212,255,0,0.022)';
        ctx.lineWidth = 1;
        const gs = 70;
        for (let x = 0; x < W; x += gs) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y < H; y += gs) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }
      }

      // ── Floating spheres
      const mx = mouse.x || W / 2;
      const my = mouse.y || H / 2;
      spheres.forEach(s => {
        const ox = Math.sin(t * s.speed + s.phase) * 28 + (mx - W / 2) * 0.015;
        const oy = Math.cos(t * s.speed * .8 + s.phase) * 22 + (my - H / 2) * 0.015;
        const grd = ctx.createRadialGradient(s.x + ox, s.y + oy, 0, s.x + ox, s.y + oy, s.r);
        grd.addColorStop(0, 'rgba(212,255,0,0.065)');
        grd.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });

      // ── Particles: update + draw
      pts.forEach(p => {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dSq = dx * dx + dy * dy;
        if (dSq < REPEL_DIST_SQ && dSq > 0) {
          const d = Math.sqrt(dSq);
          p.vx += (dx / d) * .08;
          p.vy += (dy / d) * .08;
        }
        // Stronger damping for smoother glide
        p.vx *= .96;
        p.vy *= .96;
        // Cap velocity to prevent jitter bursts
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > .6) { p.vx = (p.vx / spd) * .6; p.vy = (p.vy / spd) * .6; }
        p.x = (p.x + p.vx + W) % W;
        p.y = (p.y + p.vy + H) % H;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,255,0,${p.a})`;
        ctx.fill();
      });

      // ── Connections: squared-dist avoids sqrt for most rejected pairs
      ctx.lineWidth = .5;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dSq = dx * dx + dy * dy;
          if (dSq < CONNECT_DIST_SQ) {
            const d = Math.sqrt(dSq);
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(212,255,0,${.055 * (1 - d / 80)})`;
            ctx.stroke();
          }
        }
      }

      t++;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="hero-canvas" />;
}
