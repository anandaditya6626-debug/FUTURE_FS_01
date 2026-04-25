import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    type: 'work',
    period: '2025 — Present',
    role: 'Developer Intern',
    org: 'Future Intern',
    location: 'Remote',
    desc: 'Currently working as a developer intern, building real-world projects and continuously improving full-stack development skills in a professional environment.',
    tags: ['React', 'Node.js', 'JavaScript', 'CSS'],
    accent: '#d4ff00',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    type: 'education',
    period: '2025 — 2029',
    role: 'B.Tech — Computer Science & Design',
    org: 'Dr. B.C. Roy Engineering College',
    location: 'West Bengal, India',
    desc: 'Pursuing a Bachelor\'s degree in Computer Science and Design with a current CGPA of 8.1. Building a strong foundation in algorithms, system design, and modern UI/UX principles.',
    tags: ['Data Structures', 'System Design', 'UI/UX', 'CGPA: 8.1'],
    accent: '#00ffb3',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    type: 'growth',
    period: '2023 — Present',
    role: 'Self-Taught Developer',
    org: 'Independent Projects',
    location: 'Online',
    desc: 'Continuously self-learning modern web development, exploring AI and real-time applications. Built production-ready projects including Nexora (AI web platform), Budget Buddy (finance app), and AI Hand Detector (computer vision).',
    tags: ['React', 'Python', 'OpenCV', 'AI/ML', 'GSAP'],
    accent: '#a78bfa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function Experience() {
  const wrap  = useRef(null);
  const line  = useRef(null);
  const items = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Heading ── */
      gsap.fromTo('.exp-head > *',
        { opacity: 0, y: 28, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', stagger: .1, duration: .65, ease: 'power3.out',
          scrollTrigger: { trigger: '.exp-head', start: 'top 82%', once: true } }
      );

      /* ── Vertical line draw ── */
      gsap.fromTo(line.current,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 1.8, ease: 'power3.inOut',
          scrollTrigger: { trigger: wrap.current, start: 'top 72%', once: true } }
      );

      /* ── Cards — alternate from left & right ── */
      items.current.forEach((el, i) => {
        if (!el) return;
        const fromLeft = i % 2 === 0;
        gsap.fromTo(el,
          { opacity: 0, x: fromLeft ? -50 : 50, filter: 'blur(6px)' },
          { opacity: 1, x: 0, filter: 'blur(0px)', duration: .75, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true } }
        );
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="s-pad relative overflow-hidden" ref={wrap}>
      {/* Ambient glow */}
      <div className="absolute inset-x-0 top-0 pointer-events-none" style={{
        height: 400,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(212,255,0,0.04), transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* ── Heading ── */}
        <div className="exp-head text-center mb-20">
          <p className="font-mono text-xs tracking-[.3em] neon mb-3"
            style={{ fontFamily: 'JetBrains Mono', opacity: 0 }}>JOURNEY</p>
          <h2 className="font-black leading-none" style={{
            fontFamily: 'Space Grotesk',
            fontSize: 'clamp(2.5rem,6vw,5rem)',
            background: 'linear-gradient(135deg,#fff 40%,rgba(255,255,255,.3) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            opacity: 0,
          }}>Experience</h2>
          <p className="text-[#444] text-sm mt-3 max-w-md mx-auto" style={{ fontFamily: 'Inter', opacity: 0 }}>
            A timeline of where I've been, what I've built, and where I'm headed.
          </p>
        </div>

        {/* ── Timeline ── */}
        <div className="relative">
          {/* Center line */}
          <div
            ref={line}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(212,255,0,0.25) 15%, rgba(212,255,0,0.25) 85%, transparent)',
              boxShadow: '0 0 10px rgba(212,255,0,0.12)',
            }}
          />
          {/* Mobile left line */}
          <div className="absolute left-6 top-0 bottom-0 w-px pointer-events-none md:hidden"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(212,255,0,0.2) 10%, rgba(212,255,0,0.2) 90%, transparent)',
            }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {ITEMS.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.role}
                  ref={el => items.current[i] = el}
                  className={`relative flex flex-col md:flex-row items-start gap-0 md:gap-10 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ opacity: 0 }}
                >
                  {/* Card half */}
                  <div className={`flex-1 pl-14 md:pl-0 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <div
                      className="exp-card group relative inline-block w-full"
                      style={{
                        background: 'rgba(12,12,12,0.92)',
                        border: `1px solid ${item.accent}18`,
                        borderRadius: 20,
                        padding: '1.75rem',
                        transition: 'border-color .35s, box-shadow .35s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = `${item.accent}40`;
                        e.currentTarget.style.boxShadow  = `0 20px 50px rgba(0,0,0,.5), 0 0 20px ${item.accent}12`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = `${item.accent}18`;
                        e.currentTarget.style.boxShadow  = 'none';
                      }}
                    >
                      {/* Top accent line */}
                      <div style={{
                        position: 'absolute', top: 0, left: isLeft ? 'auto' : 0, right: isLeft ? 0 : 'auto',
                        width: '40%', height: 2, borderRadius: 2,
                        background: `linear-gradient(${isLeft ? 'to left' : 'to right'}, ${item.accent}, transparent)`,
                        opacity: 0.7,
                      }} />

                      {/* Icon + period */}
                      <div className={`flex items-center gap-2.5 mb-3 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                          background: `${item.accent}12`, border: `1px solid ${item.accent}28`,
                          color: item.accent,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          {item.icon}
                        </div>
                        <span className="font-mono text-[10px] tracking-[.18em]"
                          style={{ fontFamily: 'JetBrains Mono', color: item.accent }}>
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-bold text-lg text-[#eee] mb-0.5"
                        style={{ fontFamily: 'Space Grotesk' }}>{item.role}</h3>
                      <p className="font-mono text-[11px] mb-1"
                        style={{ fontFamily: 'JetBrains Mono', color: item.accent, opacity: 0.8 }}>
                        {item.org}
                      </p>
                      <p className="font-mono text-[10px] text-[#444] mb-4"
                        style={{ fontFamily: 'JetBrains Mono' }}>
                        📍 {item.location}
                      </p>

                      <p className="text-[#4a4a4a] text-sm leading-relaxed mb-5">{item.desc}</p>

                      {/* Tags */}
                      <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                        {item.tags.map(t => (
                          <span key={t} style={{
                            display: 'inline-block', padding: '.25rem .7rem',
                            borderRadius: 100, fontFamily: 'JetBrains Mono',
                            fontSize: '.6rem', letterSpacing: '.06em',
                            border: `1px solid ${item.accent}28`,
                            color: item.accent, background: `${item.accent}06`,
                          }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center dot (desktop) */}
                  <div className="hidden md:flex flex-col items-center flex-shrink-0" style={{ width: 24 }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: '50%',
                      background: item.accent,
                      boxShadow: `0 0 12px ${item.accent}, 0 0 28px ${item.accent}50`,
                      border: `2px solid rgba(8,8,8,1)`,
                      marginTop: 28,
                    }} />
                  </div>

                  {/* Mobile dot */}
                  <div className="md:hidden absolute left-4 top-7" style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: item.accent,
                    boxShadow: `0 0 10px ${item.accent}`,
                    transform: 'translateX(-50%)',
                  }} />

                  {/* Empty side (desktop) */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
