import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0, raf;

    // Use transform: translate3d for GPU compositing — avoids layout triggers
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.current.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
    };

    const loop = () => {
      // Slightly gentler lerp → creamier trail, less jitter
      rx += (mx - rx) * 0.09;
      ry += (my - ry) * 0.09;
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };

    const on  = () => ring.current.classList.add('hover');
    const off = () => ring.current.classList.remove('hover');

    document.addEventListener('mousemove', move, { passive: true });
    document.querySelectorAll('a,button,.proj-card,.m-card').forEach(el => {
      el.addEventListener('mouseenter', on);
      el.addEventListener('mouseleave', off);
    });

    raf = requestAnimationFrame(loop);
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dot}  className="c-dot"  />
      <div ref={ring} className="c-ring" />
    </>
  );
}
