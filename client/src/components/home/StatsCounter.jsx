import { useRef, useState, useEffect } from 'react';
import ParallaxBlurImage from '../common/ParallaxBlurImage';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const BG = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=80';

function useCountUp(target, run, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return undefined;
    const end = Number(String(target).replace(/[^\d]/g, '')) || 0;
    if (!end) { setVal(0); return undefined; }
    let raf; const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return val;
}

export default function StatsCounter() {
  const { s } = useSiteSettings();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items = [
    { value: s('stats.students'), suffix: '+', label: 'Students trained' },
    { value: s('stats.placed'), suffix: '+', label: 'Students placed' },
    { value: s('stats.courses'), suffix: '', label: 'Courses offered' },
    { value: s('stats.years'), suffix: '+', label: 'Years of trust' },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden">
      <ParallaxBlurImage image={BG} blur={2} speed={0.28} overlay="linear-gradient(rgba(0,33,71,0.88), rgba(0,22,49,0.92))" />
      <div className="container-main relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {items.map((it) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const n = useCountUp(it.value, inView);
            return (
              <div key={it.label}>
                <div className="font-display text-4xl sm:text-5xl font-bold">
                  {n.toLocaleString('en-IN')}{it.suffix}
                </div>
                <div className="text-white/70 text-sm mt-2 uppercase tracking-wide">{it.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
