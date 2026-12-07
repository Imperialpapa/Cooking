import React, { useEffect, useRef } from 'react';

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export const AtmosphereCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const drops: Drop[] = Array.from({ length: 68 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 12 + Math.random() * 18,
      speed: 2.2 + Math.random() * 3.2,
      alpha: 0.08 + Math.random() * 0.14,
    }));

    const motes: Mote[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.4,
      vx: -0.15 + Math.random() * 0.3,
      vy: -0.25 - Math.random() * 0.35,
      alpha: 0.12 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const tick = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle slanted midnight rain
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(175, 206, 232, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.2, d.y + d.len);
        ctx.stroke();

        d.x -= d.speed * 0.2;
        d.y += d.speed;
        if (d.y > height + 20) {
          d.y = -20;
          d.x = Math.random() * (width + 80);
        }
      }

      // Warm amber steam/lantern motes rising softly
      for (const m of motes) {
        const pulse = 0.65 + 0.35 * Math.sin(t * 0.0018 + m.phase);
        ctx.fillStyle = `rgba(243, 189, 108, ${m.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();

        m.x += m.vx + Math.sin(t * 0.001 + m.phase) * 0.15;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="atmosphere-canvas" />;
};
