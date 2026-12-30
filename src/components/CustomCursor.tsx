import {useEffect, useRef} from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;
    let isVisible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"]');
      isHovered = Boolean(interactive);
    };

    const onLeave = () => {
      isVisible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      const scale = isHovered ? 1.55 : 1;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
      ring.style.borderColor = isHovered ? 'rgba(140, 112, 64, 0.55)' : 'rgba(41, 38, 51, 0.24)';
      ring.style.backgroundColor = isHovered ? 'rgba(230, 221, 245, 0.24)' : 'transparent';
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, {passive: true});
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="custom-cursor-layer pointer-events-none fixed inset-0 z-50">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[#292633]/25 opacity-0 transition-[opacity,border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#8C7040] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
