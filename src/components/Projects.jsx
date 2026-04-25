import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const GITHUB = 'https://github.com/anandaditya6626-debug';

const PROJECTS = [
  {
    num: '01',
    title: 'Nexora',
    desc: 'A scalable, AI-powered web platform with modern UI, real-time data processing, and cloud-native architecture.',
    stack: ['React', 'Node.js', 'AI/ML', 'MongoDB'],
    live: 'https://nexora-seven-sooty.vercel.app/',
    repo: GITHUB,
    accent: '#d4ff00',
    preview: 'https://nexora-seven-sooty.vercel.app/',
  },
  {
    num: '02',
    title: 'Budget Buddy',
    desc: 'Smart expense tracking and personal finance management app with predictive insights and glassmorphism UI.',
    stack: ['React', 'Chart.js', 'LocalStorage', 'CSS'],
    live: 'https://budget-buddy-two-kappa.vercel.app/',
    repo: GITHUB,
    accent: '#00ffb3',
    preview: 'https://budget-buddy-two-kappa.vercel.app/',
  },
  {
    num: '03',
    title: 'AI Hand Detector',
    desc: 'Real-time hand tracking using AI and computer vision — live webcam feed with frame-by-frame gesture inference.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow'],
    live: 'https://hand-detector-two.vercel.app/',
    repo: GITHUB,
    accent: '#a78bfa',
    preview: 'https://hand-detector-two.vercel.app/',
  },
];

function Card({ p }) {
  const card  = useRef(null);
  const inner = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = card.current;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - .5) * 16;  // was 24
      const y = ((e.clientY - rect.top)  / rect.height - .5) * -12; // was -18
      gsap.to(el, { rotateX: y, rotateY: x, duration: .4, ease: 'power2.out',
        transformPerspective: 950, overwrite: 'auto' });
      gsap.to(inner.current, { x: x * .25, y: -y * .18, duration: .4,
        ease: 'power2.out', overwrite: 'auto' });
    };
    const onEnter = () => { setHovered(true); };
    const onLeave = () => {
      setHovered(false);
      gsap.to(el,            { rotateX: 0, rotateY: 0, duration: .75, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(inner.current, { x: 0, y: 0,             duration: .75, ease: 'power3.out', overwrite: 'auto' });
    };

    el.addEventListener('mousemove',  onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove',  onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);


  return (
    <div
      ref={card}
      className="proj-card gsap-hidden group"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Glow sweep ring */}
      <div className="glow-sweep" style={{ borderColor: p.accent }} />

      {/* Preview mini-frame (visible on hover) */}
      <div style={{
        overflow: 'hidden',
        height: hovered ? '160px' : '0px',
        transition: 'height .4s cubic-bezier(.17,.67,.36,1)',
        borderRadius: '20px 20px 0 0',
        position: 'relative',
      }}>
        <iframe
          src={p.live}
          title={`${p.title} preview`}
          style={{
            width: '200%', height: '400px',
            border: 'none',
            transform: 'scale(0.5) translateX(-50%) translateY(-50%)',
            transformOrigin: 'top left',
            pointerEvents: 'none',
            opacity: .85,
          }}
          loading="lazy"
        />
        {/* Overlay so it's just decorative */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, transparent 40%, rgba(14,14,14,0.98) 100%)`,
        }} />
        <div style={{
          position: 'absolute', top: 8, right: 10,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          borderRadius: 6, padding: '2px 8px',
          fontSize: '9px', fontFamily: 'JetBrains Mono',
          color: p.accent, border: `1px solid ${p.accent}30`,
        }}>LIVE PREVIEW</div>
      </div>

      {/* Card content */}
      <div ref={inner} className="p-7 relative z-10">
        {/* Number */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono font-bold text-5xl leading-none select-none"
            style={{ fontFamily: 'JetBrains Mono', color: `${p.accent}15` }}>{p.num}</span>
          <div className="w-2.5 h-2.5 rounded-full opacity-60"
            style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}` }} />
        </div>

        <h3 className="text-2xl font-bold mb-2.5" style={{ fontFamily: 'Space Grotesk', color: '#eee' }}>
          {p.title}
        </h3>
        <p className="text-[#4a4a4a] text-sm leading-relaxed mb-5">{p.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-7">
          {p.stack.map(t => (
            <span key={t} className="tag"
              style={{ borderColor: `${p.accent}35`, color: p.accent, background: `${p.accent}06` }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon py-2.5 px-5 text-[11px]"
            style={{ background: p.accent, borderRadius: 8 }}
          >
            Live Demo ↗
          </a>
          <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-[#444] hover:text-[#777] transition-colors flex items-center gap-1"
            style={{ fontFamily: 'JetBrains Mono' }}
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View Code
          </a>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-[2px] w-0 group-hover:w-full transition-all duration-700 rounded-full mx-7 mb-4"
        style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />
    </div>
  );
}

export default function Projects() {
  const section = useRef(null);
  const head    = useRef(null);
  const grid    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading — once:true prevents re-triggering on scroll back
      gsap.fromTo(head.current.querySelectorAll('.rev-item'),
        { opacity: 0, y: 35, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: .7, stagger: .1, ease: 'power3.out',
          scrollTrigger: { trigger: head.current, start: 'top 82%', once: true } }
      );
      // Cards — single staggered animation, once:true
      gsap.fromTo(grid.current.querySelectorAll('.gsap-hidden'),
        { opacity: 0, y: 55, filter: 'blur(5px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: .75, stagger: .12, ease: 'power3.out',
          scrollTrigger: { trigger: grid.current, start: 'top 80%', once: true } }
      );
    }, section);
    return () => ctx.revert();
  }, []);


  return (
    <section ref={section} id="projects" className="s-pad relative">
      {/* Side glow */}
      <div className="absolute left-0 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle,rgba(212,255,0,0.04),transparent 70%)',
          filter: 'blur(60px)', transform: 'translateX(-40%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <div ref={head} className="mb-14">
          <p className="rev-item font-mono text-xs tracking-[.3em] neon mb-3"
            style={{ fontFamily: 'JetBrains Mono' }}>SELECTED WORK</p>
          <h2 className="rev-item font-black leading-none"
            style={{
              fontFamily: 'Space Grotesk', fontSize: 'clamp(2.5rem,6vw,5rem)',
              background: 'linear-gradient(135deg,#fff 40%,rgba(255,255,255,.3) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Projects</h2>
          <p className="rev-item text-[#444] text-sm mt-3 max-w-md" style={{ fontFamily: 'Inter' }}>
            Hover a card to see a live preview. Click to open the project.
          </p>
        </div>

        <div ref={grid} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map(p => <Card key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}
