import { useEffect, useRef } from 'react';

export default function EasterEgg() {
  const buf = useRef('');
  const clicks = useRef({ n: 0, t: null });

  useEffect(() => {
    const KEY = 'hello';

    const onKey = (e) => {
      buf.current = (buf.current + e.key.toLowerCase()).slice(-KEY.length);
      if (buf.current === KEY) { fire(); buf.current = ''; }
    };

    const onLogoClick = () => {
      clicks.current.n++;
      clearTimeout(clicks.current.t);
      clicks.current.t = setTimeout(() => { clicks.current.n = 0; }, 800);
      if (clicks.current.n >= 5) { fire(); clicks.current.n = 0; }
    };

    document.addEventListener('keydown', onKey);
    const logo = document.querySelector('nav a');
    if (logo) logo.addEventListener('click', onLogoClick);
    return () => { document.removeEventListener('keydown', onKey); if (logo) logo.removeEventListener('click', onLogoClick); };
  }, []);

  const fire = () => {
    const colors = ['#d4ff00','#00ffb3','#a78bfa','#fb923c','#fff'];
    const frag = document.createDocumentFragment();
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:100000;overflow:hidden';
    document.body.appendChild(wrap);

    for (let i = 0; i < 70; i++) {
      const p = document.createElement('div');
      const c = colors[i % colors.length];
      const sz = Math.random() * 8 + 4;
      p.style.cssText = `position:absolute;left:${Math.random()*100}vw;top:100vh;width:${sz}px;height:${sz}px;background:${c};border-radius:${Math.random()>.5?'50%':'3px'};box-shadow:0 0 6px ${c}`;
      wrap.appendChild(p);
      const vy = -(Math.random()*14+6), vx = (Math.random()-.5)*5;
      let py = window.innerHeight, px = parseFloat(p.style.left), fr = 0;
      const step = () => { fr++; py += vy + .35*fr*.1; px += vx; p.style.top = py+'px'; p.style.left = px+'px'; p.style.opacity = Math.max(0,1-fr/90); if (fr<90) requestAnimationFrame(step); else p.remove(); };
      setTimeout(() => requestAnimationFrame(step), i * 18);
    }

    const toast = document.createElement('div');
    toast.textContent = '🎉 Hello there, explorer!';
    toast.style.cssText = `position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);background:rgba(10,10,10,.92);border:1px solid rgba(212,255,0,.3);color:#d4ff00;font-family:Space Grotesk,sans-serif;font-weight:700;padding:.875rem 1.75rem;border-radius:100px;z-index:100001;box-shadow:0 0 20px rgba(212,255,0,.2);font-size:.875rem;animation:fadeUp .4s ease`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.transition = 'opacity .5s'; toast.style.opacity = '0'; setTimeout(() => { toast.remove(); wrap.remove(); }, 600); }, 2500);
  };

  return null;
}
