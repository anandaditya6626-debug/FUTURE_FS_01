import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const EMAIL  = 'aditya07anand@gmail.com';
const GITHUB  = 'https://github.com/anandaditya6626-debug';

export default function Contact() {
  const wrap = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    gsap.fromTo(wrap.current.querySelectorAll('.ct-item'),
      { opacity:0, y:40, filter:'blur(5px)' },
      { opacity:1, y:0, filter:'blur(0px)', stagger:.12, duration:.75, ease:'power3.out',
        scrollTrigger:{ trigger:wrap.current, start:'top 78%', once:true } }
    );
  }, []);


  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="s-pad relative overflow-hidden" ref={wrap}>
      {/* glow bottom */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height:300, background:'radial-gradient(ellipse at 50% 100%, rgba(212,255,0,0.06),transparent 70%)', filter:'blur(40px)' }} />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="ct-item font-mono text-xs tracking-[.3em] neon mb-4" style={{ fontFamily:'JetBrains Mono', opacity:0 }}>GET IN TOUCH</p>

        <h2 className="ct-item font-black mb-4 leading-none" style={{
          fontFamily:'Space Grotesk', fontSize:'clamp(3rem,10vw,7rem)', opacity:0,
          background:'linear-gradient(135deg,#fff 30%,rgba(255,255,255,.3) 100%)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
        }}>LET'S TALK</h2>

        <p className="ct-item text-[#555] text-lg mb-14 max-w-sm mx-auto" style={{ opacity:0 }}>
          Open to internships, freelance, and cool collaborations. Let's build something great.
        </p>

        {/* Email card */}
        <div className="ct-item glass p-6 flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto mb-4" style={{ opacity:0 }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background:'rgba(212,255,0,0.08)', border:'1px solid rgba(212,255,0,0.15)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#d4ff00" strokeWidth={1.5} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <div className="flex-1 text-left">
            <p className="font-mono text-[10px] text-[#444] mb-0.5" style={{ fontFamily:'JetBrains Mono' }}>EMAIL</p>
            <button onClick={copy} className="h-ul font-semibold text-sm text-[#e0e0e0] hover:text-[#d4ff00] transition-colors" style={{ fontFamily:'Space Grotesk', background:'none', border:'none' }}>
              {EMAIL}
            </button>
          </div>
          <button onClick={copy} className="flex-shrink-0 px-3 py-1.5 rounded-lg font-mono text-xs transition-all duration-300"
            style={{ fontFamily:'JetBrains Mono', border:`1px solid ${copied ? '#00ffb3' : 'rgba(212,255,0,0.2)'}`, color:copied ? '#00ffb3' : '#d4ff00', background:copied ? 'rgba(0,255,179,0.08)' : 'transparent' }}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        {/* GitHub card */}
        <a href={GITHUB} target="_blank" rel="noopener noreferrer"
          className="ct-item glass p-6 flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto group hover:border-[rgba(212,255,0,0.28)] transition-all duration-300"
          style={{ opacity:0, display:'flex' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background:'rgba(212,255,0,0.08)', border:'1px solid rgba(212,255,0,0.15)' }}>
            <svg viewBox="0 0 24 24" fill="#d4ff00" className="w-5 h-5">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </div>
          <div className="flex-1 text-left">
            <p className="font-mono text-[10px] text-[#444] mb-0.5" style={{ fontFamily:'JetBrains Mono' }}>GITHUB</p>
            <span className="h-ul font-semibold text-sm text-[#e0e0e0] group-hover:text-[#d4ff00] transition-colors" style={{ fontFamily:'Space Grotesk' }}>
              anandaditya6626-debug
            </span>
          </div>
          <svg className="w-4 h-4 text-[#333] group-hover:text-[#d4ff00] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </section>
  );
}
