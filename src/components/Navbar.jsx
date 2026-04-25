import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LINKS = ['about', 'projects', 'skills', 'experience', 'contact'];

export default function Navbar() {
  const nav    = useRef(null);
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState('about');
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    // Entrance
    gsap.fromTo(nav.current,
      { y: -70, opacity: 0 },
      { y: 0, opacity: 1, duration: .9, ease: 'power3.out', delay: 3.2 }
    );

    // Scroll → glass + active section detection
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      for (const id of [...LINKS].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      ref={nav}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-[rgba(212,255,0,0.06)]' : 'bg-transparent'
      }`}
      style={{ opacity: 0, borderRadius: 0 }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between py-4">

        {/* Logo */}
        <a href="#about" className="flex items-center gap-2.5 group" onClick={closeMenu}>
          <div className="w-9 h-9 rounded-xl border border-[rgba(212,255,0,0.2)] flex items-center justify-center
            transition-all duration-300 group-hover:border-[#d4ff00] group-hover:shadow-[0_0_16px_rgba(212,255,0,0.28)]">
            <span className="neon font-black text-sm" style={{ fontFamily: 'Space Grotesk' }}>AA</span>
          </div>
          <span className="hidden sm:block font-mono text-[10px] text-[#444] tracking-[.22em]"
            style={{ fontFamily: 'JetBrains Mono' }}>ADITYA ANAND</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(l => (
            <a
              key={l}
              href={`#${l}`}
              className={`nav-a relative ${active === l ? 'active' : ''}`}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
          <a href="#contact" className="btn-neon py-2 px-5 text-[11px]" style={{ borderRadius: 7 }}>
            Hire Me
          </a>
        </div>

        {/* Mobile: Hire Me + Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a href="#contact" className="btn-neon py-1.5 px-4 text-[10px]" style={{ borderRadius: 7 }}>
            Hire Me
          </a>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded-xl
              border border-[rgba(212,255,0,0.18)] transition-all duration-300
              hover:border-[rgba(212,255,0,0.5)] hover:shadow-[0_0_12px_rgba(212,255,0,0.15)]"
            aria-label="Toggle menu"
          >
            <span className={`block w-4.5 h-px bg-[#d4ff00] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}
              style={{ width: 18 }} />
            <span className={`block h-px bg-[#d4ff00] transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'}`}
              style={{ width: 14 }} />
            <span className={`block h-px bg-[#d4ff00] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}
              style={{ width: 18 }} />
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(20px)', borderTop: menuOpen ? '1px solid rgba(212,255,0,0.06)' : 'none' }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
          {LINKS.map(l => (
            <a
              key={l}
              href={`#${l}`}
              onClick={closeMenu}
              className={`flex items-center gap-3 py-3 px-3 rounded-xl transition-all duration-200
                font-mono text-[11px] tracking-[.18em] uppercase
                ${active === l
                  ? 'text-[#d4ff00] bg-[rgba(212,255,0,0.06)]'
                  : 'text-[#555] hover:text-[#d4ff00] hover:bg-[rgba(212,255,0,0.04)]'
                }`}
              style={{ fontFamily: 'JetBrains Mono' }}
            >
              {active === l && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff00] flex-shrink-0"
                  style={{ boxShadow: '0 0 6px #d4ff00' }} />
              )}
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
