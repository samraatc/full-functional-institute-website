import { useRef, useState, useEffect } from 'react';

/**
 * A self-contained, blurred, parallax background layer.
 * Drop it as the FIRST child of a `relative overflow-hidden` section, then
 * render your (transparent / glass) content after it with `relative z-10`.
 *
 * - Parallax + blur are disabled on < md and when prefers-reduced-motion is set.
 * - The image is scaled up so the translate never reveals an edge.
 *
 * @param {{ image: string, speed?: number, blur?: number, overlay?: string,
 *           position?: string, className?: string }} props
 */
export default function ParallaxBlurImage({
  image,
  speed = 0.25,
  blur = 4,
  overlay = 'linear-gradient(rgba(0,33,71,0.55), rgba(0,22,49,0.65))',
  position = 'center',
  className = '',
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(wide && !reduce);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let raf = null;
    const update = () => {
      raf = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const delta = sectionCenter - window.innerHeight / 2;
      setOffset(-delta * speed);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled, speed]);

  return (
    <div ref={ref} aria-hidden="true" className={`absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="parallax-layer absolute inset-0"
        style={{
          transform: enabled ? `translate3d(0, ${offset}px, 0) scale(1.22)` : 'scale(1.06)',
        }}
      >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: position, filter: `blur(${blur}px)` }}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="absolute inset-0" style={{ background: overlay }} />
    </div>
  );
}
