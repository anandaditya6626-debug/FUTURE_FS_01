import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name:'HTML & CSS',   pct:95, icon:'🌐' },
  { name:'JavaScript',   pct:88, icon:'⚡' },
  { name:'React',        pct:85, icon:'⚛️' },
  { name:'Python',       pct:80, icon:'🐍' },
  { name:'Node.js',      pct:75, icon:'🟢' },
  { name:'Git & DevOps', pct:78, icon:'🔧' },
];

const BUBBLES = [
  { name:'React',  x:'12%', y:'18%', d:0   },
  { name:'Node',   x:'78%', y:'12%', d:0.4 },
  { name:'Python', x:'62%', y:'68%', d:0.8 },
  { name:'Git',    x:'18%', y:'74%', d:1.2 },
  { name:'CSS',    x:'44%', y:'28%', d:0.6 },
  { name:'JS',     x:'84%', y:'52%', d:0.2 },
];

export default function Skills() {
  const wrap = useRef(null);
  const fills = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading — once:true
      gsap.fromTo('.skills-head > *',
        { opacity:0, x:-25 },
        { opacity:1, x:0, stagger:.1, duration:.6, ease:'power3.out',
          scrollTrigger:{ trigger:'.skills-head', start:'top 82%', once:true }
        }
      );

      // Bars — once:true, lighter blur
      gsap.fromTo('.skill-row',
        { opacity:0, x:-18 },
        { opacity:1, x:0, stagger:.09, duration:.55, ease:'power3.out',
          scrollTrigger:{ trigger:wrap.current, start:'top 78%', once:true,
            onEnter: () => document.querySelectorAll('.s-fill').forEach(f => f.classList.add('on')),
          }
        }
      );

      // Bubbles — reduced float amplitude, once:true for entrance
      document.querySelectorAll('.bubble').forEach((b, i) => {
        gsap.fromTo(b,
          { opacity:0, scale:.55 },
          { opacity:1, scale:1, duration:.55, delay:.25 + i * .09, ease:'back.out(1.4)',
            scrollTrigger:{ trigger:wrap.current, start:'top 78%', once:true }
          }
        );
        // Continuous float — reduced y amplitude for smoother feel
        gsap.to(b, {
          y: -9, duration: 2.8 + i * .3,
          repeat: -1, yoyo: true, ease:'sine.inOut', delay: i * .2,
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);


  return (
    <section id="skills" className="s-pad relative overflow-hidden" ref={wrap}>
      {/* glow right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(212,255,0,0.04),transparent 70%)', filter:'blur(60px)', transform:'translateX(40%) translateY(-50%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — bars */}
          <div>
            <div className="skills-head mb-10">
              <p className="font-mono text-xs tracking-[.3em] neon mb-2" style={{ fontFamily:'JetBrains Mono', opacity:0 }}>EXPERTISE</p>
              <h2 className="font-black leading-none" style={{
                fontFamily:'Space Grotesk', fontSize:'clamp(2.5rem,5vw,4rem)', opacity:0,
                background:'linear-gradient(135deg,#fff 40%,rgba(255,255,255,.35) 100%)',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              }}>Skills</h2>
            </div>

            {SKILLS.map((s, i) => (
              <div key={s.name} className="skill-row mb-5" style={{ opacity:0 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{s.icon}</span>
                    <span className="font-semibold text-sm text-[#e0e0e0]" style={{ fontFamily:'Space Grotesk' }}>{s.name}</span>
                  </div>
                  <span className="font-mono text-xs neon" style={{ fontFamily:'JetBrains Mono' }}>{s.pct}%</span>
                </div>
                <div className="s-track">
                  <div className="s-fill" style={{ width:`${s.pct}%`, transitionDelay:`${i*.1+.3}s` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Right — floating bubbles */}
          <div className="relative h-72 lg:h-full hidden lg:block">
            {BUBBLES.map((b, i) => (
              <div key={b.name} className="bubble glass absolute px-4 py-2 font-mono text-sm font-semibold neon"
                style={{ left:b.x, top:b.y, opacity:0, fontFamily:'JetBrains Mono', zIndex:2 }}>
                {b.name}
              </div>
            ))}
            {/* Centre orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-[rgba(212,255,0,0.2)] flex items-center justify-center z-10">
              <span className="neon font-bold text-xl" style={{ fontFamily:'Space Grotesk' }}>DEV</span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full"
              style={{ background:'radial-gradient(circle,rgba(212,255,0,0.12),transparent 70%)', filter:'blur(20px)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
