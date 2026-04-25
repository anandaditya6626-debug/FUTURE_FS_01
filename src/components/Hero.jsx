import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroCanvas from './HeroCanvas';

// Simpler stagger animation — animate word groups not individual chars
function splitWords(text) {
  return text.split('').map((ch, i) => (
    <span key={i} className="char"
      style={{ display: ch === ' ' ? 'inline' : 'inline-block' }}>
      {ch === ' ' ? '\u00A0' : ch}
    </span>
  ));
}

export default function Hero() {
  const section    = useRef(null);
  const badge      = useRef(null);
  const line1      = useRef(null);
  const line2      = useRef(null);
  const role       = useRef(null);
  const tag        = useRef(null);
  const ctaWrap    = useRef(null);
  const imgWrap    = useRef(null);
  const scrollHint = useRef(null);
  const btnV       = useRef(null);
  const btnT       = useRef(null);

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);

    /* ── Set initial states ── */
    gsap.set([line1.current, line2.current], { opacity: 0, y: 50, filter: 'blur(10px)' });
    gsap.set(role.current,   { opacity: 0, y: 24, filter: 'blur(6px)' });
    gsap.set([badge.current, tag.current, ctaWrap.current, scrollHint.current], { opacity: 0, y: 18 });
    gsap.set(imgWrap.current, { opacity: 0, scale: 0.9, y: 18 });

    /* ── Entrance timeline ── */
    const tl = gsap.timeline({ delay: 2.9 });

    tl.to(badge.current,
        { opacity: 1, y: 0, duration: .45, ease: 'power3.out' })
      .to(line1.current, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: .65, ease: 'power3.out',
      }, '-=.15')
      .to(line2.current, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: .65, ease: 'power3.out',
      }, '-=.5')
      .to(role.current, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: .45, ease: 'power3.out',
      }, '-=.35')
      .to(tag.current,     { opacity: 1, y: 0, duration: .4, ease: 'power3.out' }, '-=.15')
      .to(ctaWrap.current, { opacity: 1, y: 0, duration: .4, ease: 'power3.out' }, '-=.25')
      .to(imgWrap.current, {
        opacity: 1, scale: 1, y: 0,
        duration: .9, ease: 'power3.out',
      }, '-=.8')
      .to(scrollHint.current, { opacity: 1, duration: .35 }, '-=.1');

    /* ── Mouse parallax — dirty flag avoids redundant GSAP tween calls ── */
    let dirty = false;
    let cx = 0, cy = 0;

    const onMouse = (e) => {
      cx = (e.clientX / window.innerWidth  - .5) * 12;  // reduced from 16
      cy = (e.clientY / window.innerHeight - .5) * 7;   // reduced from 10
      dirty = true;
    };

    const applyParallax = () => {
      if (!dirty) return;
      dirty = false;
      gsap.to(line1.current,   { x: cx * .45, y: cy * .28, duration: 1.4, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(line2.current,   { x: cx * .45, y: cy * .28, duration: 1.4, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(role.current,    { x: cx * .22, y: cy * .16, duration: 1.6, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(imgWrap.current, { x: cx * -.45, y: cy * -.3, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
    };

    // Apply parallax on RAF so GSAP doesn't fire more than once per frame
    let raf;
    const rafLoop = () => { applyParallax(); raf = requestAnimationFrame(rafLoop); };
    rafLoop();

    window.addEventListener('mousemove', onMouse, { passive: true });

    /* ── Magnetic buttons ── */
    const mag = (el) => {
      if (!el) return;
      const mv = (e) => {
        const r  = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width  / 2) * .3;
        const dy = (e.clientY - r.top  - r.height / 2) * .3;
        gsap.to(el, { x: dx, y: dy, duration: .45, ease: 'power2.out', overwrite: 'auto' });
      };
      const lv = () => gsap.to(el, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,0.5)', overwrite: 'auto' });
      el.addEventListener('mousemove', mv);
      el.addEventListener('mouseleave', lv);
      return () => { el.removeEventListener('mousemove', mv); el.removeEventListener('mouseleave', lv); };
    };
    const c1 = mag(btnV.current);
    const c2 = mag(btnT.current);

    /* ── Image tilt — reduced angles for smoothness ── */
    const img = imgWrap.current;
    const onImgMove = (e) => {
      const r = img.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - .5) * 10;  // was 14
      const y = ((e.clientY - r.top)  / r.height - .5) * -7;  // was -10
      gsap.to(img, { rotateX: y, rotateY: x, duration: .45, ease: 'power2.out',
        transformPerspective: 900, overwrite: 'auto' });
    };
    const onImgLeave = () => gsap.to(img, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out', overwrite: 'auto' });
    img.addEventListener('mousemove', onImgMove);
    img.addEventListener('mouseleave', onImgLeave);

    return () => {
      window.removeEventListener('mousemove', onMouse);
      cancelAnimationFrame(raf);
      c1?.(); c2?.();
      img.removeEventListener('mousemove', onImgMove);
      img.removeEventListener('mouseleave', onImgLeave);
    };
  }, []);


  return (
    <section
      ref={section}
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(212,255,0,0.045) 0%, transparent 70%)' }}
    >
      <HeroCanvas />

      {/* Top ambient glow */}
      <div className="absolute pointer-events-none" style={{
        top: '-10%', left: '50%', transform: 'translateX(-50%)',
        width: '800px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(212,255,0,0.05) 0%, transparent 68%)',
        filter: 'blur(55px)',
      }} />

      {/* Right glow */}
      <div className="absolute right-0 top-1/2 pointer-events-none" style={{
        width: '450px', height: '600px',
        background: 'radial-gradient(ellipse at right, rgba(212,255,0,0.04) 0%, transparent 70%)',
        filter: 'blur(60px)',
        transform: 'translateX(20%) translateY(-50%)',
      }} />

      {/* ── Two-column layout ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-screen py-28">

          {/* ── LEFT: Text ── */}
          <div>
            {/* Availability badge */}
            <div ref={badge}
              className="inline-flex items-center gap-2.5 mb-9 px-5 py-2.5 glass rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#d4ff00] animate-pulse" />
              <span className="font-mono text-[11px] tracking-[.26em] text-[#555]"
                style={{ fontFamily: 'JetBrains Mono' }}>
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Name — letter-by-letter, BIGGER + readable */}
            {/* Name lines — wrapper animated, gradient text untouched */}
            <div style={{ marginBottom: '.5rem' }}>
              <div ref={line1}>
                <h1 style={{
                  fontFamily: 'Space Grotesk', fontWeight: 900,
                  fontSize: 'clamp(3.4rem, 9.5vw, 7.5rem)',
                  lineHeight: .88, letterSpacing: '-.025em',
                  color: '#ffffff',
                  display: 'block',
                  textShadow: '0 0 60px rgba(255,255,255,0.1)',
                }}>ADITYA</h1>
              </div>
              <div ref={line2}>
                <h1 style={{
                  fontFamily: 'Space Grotesk', fontWeight: 900,
                  fontSize: 'clamp(3.4rem, 9.5vw, 7.5rem)',
                  lineHeight: .95, letterSpacing: '-.025em',
                  color: '#ffffff',
                  display: 'block',
                  marginBottom: '1.3rem',
                  textShadow: '0 0 60px rgba(255,255,255,0.1)',
                }}>ANAND</h1>
              </div>
            </div>

            {/* Role */}
            <div ref={role} className="mb-5" style={{ perspective: '400px' }}>
              <span className="neon" style={{
                fontFamily: 'JetBrains Mono', fontWeight: 600,
                fontSize: 'clamp(.8rem, 2.2vw, 1.1rem)', letterSpacing: '.22em',
              }}>
              {splitWords('FULL STACK DEVELOPER')}
              </span>
            </div>

            {/* Tagline */}
            <p ref={tag} className="mb-11 max-w-md leading-relaxed"
              style={{ color: '#505050', fontSize: '1rem' }}>
              I build{' '}
              <span style={{ color: '#ccc', fontWeight: 500 }}>modern, scalable</span>, and{' '}
              <span className="neon" style={{ fontWeight: 600 }}>intelligent</span>{' '}
              web experiences.
            </p>

            {/* CTAs — magnetic */}
            <div ref={ctaWrap} className="flex flex-wrap gap-4">
              <div ref={btnV} className="mag-wrap">
                <a href="#projects" className="btn-neon group">
                  View Projects
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1.5"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
              <div ref={btnT} className="mag-wrap">
                <a href="#contact" className="btn-ghost group">
                  Let's Talk
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Photo — ROUNDED RECTANGLE ── */}
          <div className="flex items-center justify-center lg:justify-end">
            <div
              ref={imgWrap}
              className="relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Glow behind card */}
              <div className="absolute -inset-6 rounded-3xl pointer-events-none" style={{
                background: 'radial-gradient(ellipse, rgba(212,255,0,0.13) 0%, transparent 68%)',
                filter: 'blur(28px)',
                animation: 'glowPulse 3.5s ease-in-out infinite',
              }} />

              {/* ✅ ROUNDED RECTANGLE frame (NOT circle) */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: 'clamp(260px, 34vw, 400px)',
                  height: 'clamp(320px, 42vw, 490px)',
                  borderRadius: '22px',
                  border: '1px solid rgba(212,255,0,0.22)',
                  background: '#0c0c0c',
                  boxShadow: '0 0 0 1px rgba(212,255,0,0.06), 0 30px 70px rgba(0,0,0,.65)',
                  transition: 'box-shadow .4s',
                  animation: 'floatImg 5s ease-in-out infinite',
                  willChange: 'transform',
                  transform: 'translate3d(0,0,0)',
                }}
              >
                {/* Subtle inner top glow */}
                <div className="absolute top-0 inset-x-0 pointer-events-none" style={{
                  height: '50%',
                  background: 'radial-gradient(ellipse at 50% -10%, rgba(212,255,0,0.065) 0%, transparent 65%)',
                  zIndex: 1,
                }} />

                {/* ✅ Photo — portrait crop, top-focused */}
                <img
                  src="/avatar.png"
                  alt="Aditya Anand"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', objectPosition: 'center 8%',
                    display: 'block',
                    filter: 'brightness(1.05) contrast(1.06) saturate(1.04)',
                  }}
                />

                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
                  height: '38%',
                  background: 'linear-gradient(to top, rgba(8,8,8,.97) 0%, rgba(8,8,8,.55) 55%, transparent 100%)',
                  zIndex: 2,
                }} />

                {/* Side vignette */}
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'radial-gradient(ellipse at center, transparent 55%, rgba(8,8,8,.45) 100%)',
                  zIndex: 2,
                }} />

                {/* Name card */}
                <div className="absolute bottom-4 left-4 right-4" style={{ zIndex: 3 }}>
                  <div className="glass px-4 py-2.5 rounded-xl flex items-center justify-between"
                    style={{ background: 'rgba(8,8,8,0.7)', backdropFilter: 'blur(16px)' }}>
                    <div>
                      <p className="font-bold text-sm text-[#e8e8e8]"
                        style={{ fontFamily: 'Space Grotesk' }}>Aditya Anand</p>
                      <p className="font-mono text-[9px] neon"
                        style={{ fontFamily: 'JetBrains Mono' }}>Full Stack Developer</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#d4ff00] animate-pulse" />
                      <span className="font-mono text-[9px] text-[#444]"
                        style={{ fontFamily: 'JetBrains Mono' }}>OPEN TO WORK</span>
                    </div>
                  </div>
                </div>

                {/* Neon corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none" style={{ zIndex: 3 }}>
                  <div style={{ position:'absolute', top:0, left:0, width:28, height:2, background:'var(--neon)', borderRadius:2, opacity:.7 }} />
                  <div style={{ position:'absolute', top:0, left:0, width:2, height:28, background:'var(--neon)', borderRadius:2, opacity:.7 }} />
                </div>
                <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none" style={{ zIndex: 3 }}>
                  <div style={{ position:'absolute', top:0, right:0, width:28, height:2, background:'var(--neon)', borderRadius:2, opacity:.7 }} />
                  <div style={{ position:'absolute', top:0, right:0, width:2, height:28, background:'var(--neon)', borderRadius:2, opacity:.7 }} />
                </div>
              </div>

              {/* Floating badge — Projects */}
              <div className="absolute glass px-3.5 py-2.5 rounded-2xl text-center pointer-events-none"
                style={{
                  left: '-13%', top: '22%',
                  animation: 'floatBadge 3.3s ease-in-out infinite',
                  boxShadow: '0 0 20px rgba(212,255,0,.1)',
                }}>
                <p className="font-black text-xl neon" style={{ fontFamily: 'Space Grotesk' }}>3+</p>
                <p className="font-mono text-[9px] text-[#444]" style={{ fontFamily: 'JetBrains Mono' }}>PROJECTS</p>
              </div>

              {/* Floating badge — Skills */}
              <div className="absolute glass px-3.5 py-2.5 rounded-2xl text-center pointer-events-none"
                style={{
                  right: '-12%', top: '48%',
                  animation: 'floatBadge 3.9s ease-in-out infinite .6s',
                  boxShadow: '0 0 20px rgba(212,255,0,.1)',
                }}>
                <p className="font-black text-xl neon" style={{ fontFamily: 'Space Grotesk' }}>6+</p>
                <p className="font-mono text-[9px] text-[#444]" style={{ fontFamily: 'JetBrains Mono' }}>SKILLS</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll hint */}
      <div ref={scrollHint}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="font-mono text-[9px] tracking-[.4em] text-[#2e2e2e]"
          style={{ fontFamily: 'JetBrains Mono' }}>SCROLL</span>
        <div style={{
          width: 1, height: 45,
          background: 'linear-gradient(to bottom, var(--neon), transparent)',
          animation: 'scrollPulse 1.6s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes glowPulse   { 0%,100%{opacity:.5;transform:translate3d(0,0,0) scale(1)} 50%{opacity:.9;transform:translate3d(0,0,0) scale(1.04)} }
        @keyframes floatImg    { 0%,100%{transform:translate3d(0,0,0)} 50%{transform:translate3d(0,-12px,0)} }
        @keyframes floatBadge  { 0%,100%{transform:translate3d(0,0,0)} 50%{transform:translate3d(0,-8px,0)} }
        @keyframes scrollPulse { 0%,100%{opacity:.25;transform:scaleY(.6)} 50%{opacity:1;transform:scaleY(1)} }
      `}</style>
    </section>
  );
}
