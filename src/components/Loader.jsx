import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onDone }) {
  const el    = useRef(null);
  const logo  = useRef(null);
  const bar   = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    // Force GSAP to run even if tab is not focused
    gsap.ticker.lagSmoothing(0);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(el.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power3.inOut',
          onComplete: () => {
            if (el.current) el.current.style.display = 'none';
            onDone();
          },
        });
      },
    });

    tl.set(logo.current, { y: 20 })
      .to(logo.current,  { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' })
      .to(label.current, { opacity: 1, duration: 0.35 }, '-=0.2')
      .to(bar.current,   { width: '100%', duration: 1.2, ease: 'power2.inOut' }, '-=0.25')
      .to({}, { duration: 0.25 }); // hold briefly then auto-complete
  }, []);


  return (
    <div id="loader" ref={el}>
      <div
        ref={logo}
        className="loader-logo"
        style={{ opacity: 0 }}
      >
        AA
      </div>
      <p
        ref={label}
        className="loader-label"
        style={{ opacity: 0 }}
      >
        LOADING PORTFOLIO
      </p>
      <div className="loader-bar-track">
        <div ref={bar} className="loader-bar" style={{ width: '0%' }} />
      </div>
    </div>
  );
}
