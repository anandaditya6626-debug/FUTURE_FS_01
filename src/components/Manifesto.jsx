import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  { title:'Clean Code',      desc:'Every line written with intention. Readable, maintainable, and elegant.',  accent:'#d4ff00',
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg> },
  { title:'Smart Solutions',  desc:'Engineering problems with first-principles thinking. Build what matters.',  accent:'#00ffb3',
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg> },
  { title:'User First',       desc:'Every pixel serves the user. Design grounded in empathy and delight.',     accent:'#a78bfa',
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg> },
  { title:'AI Driven',        desc:'Integrating intelligence at every layer. Automating the tedious, amplifying the creative.', accent:'#fb923c',
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" /></svg> },
];

export default function Manifesto() {
  const wrap = useRef(null);

  useEffect(() => {
    gsap.fromTo(wrap.current.querySelectorAll('.man-head > *'),
      { opacity:0, y:26 }, { opacity:1, y:0, stagger:.1, duration:.65, ease:'power3.out',
        scrollTrigger:{ trigger:wrap.current, start:'top 82%', once:true } }
    );
    gsap.fromTo(wrap.current.querySelectorAll('.m-card'),
      { opacity:0, y:40, filter:'blur(5px)' },
      { opacity:1, y:0, filter:'blur(0px)', stagger:.09, duration:.7, ease:'power3.out',
        scrollTrigger:{ trigger:wrap.current, start:'top 75%', once:true } }
    );
  }, []);


  return (
    <section className="s-pad relative overflow-hidden" ref={wrap}>
      {/* Animated scan lines — slowed for smoother compositing */}
      {[0,1,2].map(i => (
        <div key={i} className="absolute w-full h-px pointer-events-none overflow-hidden" style={{ top:`${25+i*25}%` }}>
          <div style={{ width:'100%', height:'100%', background:'linear-gradient(90deg,transparent,rgba(212,255,0,0.03),transparent)',
            animation:`scanLine ${12+i*3}s linear infinite ${i*2}s`, willChange:'transform' }} />
        </div>
      ))}


      <div className="max-w-6xl mx-auto px-6">
        <div className="man-head text-center mb-14">
          <p className="font-mono text-xs tracking-[.3em] neon mb-3" style={{ fontFamily:'JetBrains Mono', opacity:0 }}>PHILOSOPHY</p>
          <h2 className="font-black leading-none" style={{
            fontFamily:'Space Grotesk', fontSize:'clamp(2.5rem,6vw,5rem)', opacity:0,
            background:'linear-gradient(135deg,#fff 40%,rgba(255,255,255,.35) 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>My Manifesto</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map(c => (
            <div key={c.title} className="m-card group" style={{ opacity:0 }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background:`${c.accent}12`, color:c.accent, border:`1px solid ${c.accent}25` }}>
                {c.icon}
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#e8e8e8]" style={{ fontFamily:'Space Grotesk' }}>{c.title}</h3>
              <p className="text-[#555] text-sm leading-relaxed">{c.desc}</p>
              <div className="mt-5 h-px w-0 group-hover:w-full transition-all duration-700 rounded-full"
                style={{ background:`linear-gradient(90deg,${c.accent},transparent)` }} />
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes scanLine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}`}</style>
    </section>
  );
}
