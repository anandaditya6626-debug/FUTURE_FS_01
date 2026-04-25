import { useEffect, useRef } from 'react';

export default function ScrollBar() {
  const bar = useRef(null);
  useEffect(() => {
    const fn = () => {
      const d = document.documentElement;
      const pct = (d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100;
      if (bar.current) bar.current.style.width = pct + '%';
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return <div ref={bar} className="scroll-bar" />;
}
