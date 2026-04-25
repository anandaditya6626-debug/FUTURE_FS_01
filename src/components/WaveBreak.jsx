import { useEffect, useRef } from 'react';

export default function WaveBreak() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W, H, t = 0, raf;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      [
        { amp:16, freq:.007, spd:.018, a:.22, y:.35 },
        { amp:10, freq:.011, spd:.026, a:.13, y:.55 },
        { amp:6,  freq:.017, spd:.038, a:.07, y:.72 },
      ].forEach(({ amp, freq, spd, a, y }) => {
        ctx.beginPath();
        ctx.moveTo(0, H * y);
        for (let x = 0; x <= W; x += 2)
          ctx.lineTo(x, H * y + Math.sin(x * freq + t * spd * 60) * amp);
        ctx.strokeStyle = `rgba(212,255,0,${a})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });
      t++;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div style={{ height:100, position:'relative', overflow:'hidden' }}>
      <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} />
    </div>
  );
}
