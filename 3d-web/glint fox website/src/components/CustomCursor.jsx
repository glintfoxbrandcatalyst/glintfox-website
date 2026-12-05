import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: pos.x, y: pos.y };
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      const target = e.target?.closest(
        'a, button, input, select, textarea, [data-cursor="interactive"]'
      );
      const nextHover = Boolean(target);
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        ring.dataset.hover = nextHover ? 'true' : 'false';
        dot.dataset.hover = nextHover ? 'true' : 'false';
      }
    };

    const onLeave = () => {
      isVisible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      current.x += (pos.x - current.x) * 0.2;
      current.y += (pos.y - current.y) * 0.2;

      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${
        isHovering ? 2.15 : 1
      })`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-hover="false"
        className="pointer-events-none fixed left-0 top-0 z-[120] h-8 w-8 rounded-full border border-[#00B4FF]/45 opacity-0 transition-[opacity,border-color,background-color] duration-200 data-[hover=true]:border-[#FFA41B]/95 data-[hover=true]:bg-[#FFA41B]/12"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        data-hover="false"
        className="pointer-events-none fixed left-0 top-0 z-[121] h-2 w-2 rounded-full bg-[#FFA41B] opacity-0 transition-[opacity,transform,background-color] duration-150 data-[hover=true]:scale-125 data-[hover=true]:bg-[#00B4FF]"
      />
    </>
  );
}
