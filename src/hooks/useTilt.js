import { useEffect, useRef } from 'react';

// Tilts an element gently towards the pointer with a damped spring.
// It stops its animation loop when settled and does nothing when the visitor prefers reduced motion.
export default function useTilt(maxX = 3.5, maxY = 7) {
  const ref = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const s = { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      s.vx += ((s.targetX - s.x) * 60 - 11 * s.vx) * dt;
      s.vy += ((s.targetY - s.y) * 60 - 11 * s.vy) * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (ref.current) ref.current.style.transform = `rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
      const moving = Math.abs(s.targetX - s.x) + Math.abs(s.targetY - s.y) + Math.abs(s.vx) + Math.abs(s.vy) > 0.03;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e) => {
      if (reduced.matches) return;
      s.targetY = (e.clientX / window.innerWidth - 0.5) * 2 * maxY;
      s.targetX = -(e.clientY / window.innerHeight - 0.5) * 2 * maxX;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [maxX, maxY]);

  return ref;
}
