import gsap from 'gsap';
import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'left', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'top', { duration: 0.1, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'left', { duration: 0.32, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'top', { duration: 0.32, ease: 'power3.out' });

    const handleMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, select, textarea, [data-interactive]')) {
        document.body.classList.add('skyframe-cursor-hover');
      }
    };

    const handleOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, select, textarea, [data-interactive]')) {
        document.body.classList.remove('skyframe-cursor-hover');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      document.body.classList.remove('skyframe-cursor-hover');
    };
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden="true" className="skyframe-cursor-dot" />
      <div ref={ringRef} aria-hidden="true" className="skyframe-cursor-ring" />
    </>
  );
}
