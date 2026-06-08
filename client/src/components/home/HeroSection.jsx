import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import ParallaxBlurImage from '../common/ParallaxBlurImage';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const TABS = [
  { key: 'computer', label: 'Computer' },
  { key: 'university', label: 'University' },
  { key: 'vocational', label: 'Vocational' },
];

export default function HeroSection() {
  const { s } = useSiteSettings();
  const navigate = useNavigate();
  const [tab, setTab] = useState('computer');
  const [q, setQ] = useState('');

  const onSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('category', tab);
    if (q.trim()) params.set('q', q.trim());
    navigate(`/courses?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Full single hero image — sharp (no blur), gentle parallax, gradient for legibility */}
      <ParallaxBlurImage
        image={s('hero.image')}
        blur={0}
        speed={0.18}
        overlay="linear-gradient(100deg, rgba(0,22,49,0.82) 0%, rgba(0,33,71,0.55) 50%, rgba(0,33,71,0.25) 100%)"
      />

      <div className="container-main relative z-10 py-24">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-primary-200 text-sm font-semibold uppercase tracking-[0.18em]"
          >
            <span className="w-8 h-px bg-primary-300" /> {s('site.name', 'DCC Infotech')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] mt-4"
          >
            {s('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-white/85 mt-6 max-w-2xl leading-relaxed"
          >
            {s('hero.subtitle')}
          </motion.p>

          {/* Course search card — transparent glass over the image */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 glass-light rounded-lg p-5 sm:p-6 max-w-2xl"
          >
            <p className="text-white font-semibold mb-3">Start your journey — find a course</p>
            <div className="flex gap-1.5 mb-3" role="tablist">
              {TABS.map((t) => (
                <button
                  key={t.key} role="tab" aria-selected={tab === t.key}
                  onClick={() => setTab(t.key)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${tab === t.key ? 'bg-white text-oxford' : 'bg-white/15 text-white hover:bg-white/25'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <form onSubmit={onSearch} className="flex flex-col sm:flex-row gap-2">
              <div className="flex items-center bg-white rounded-md flex-1 overflow-hidden">
                <Search size={18} className="ml-3 text-gray-400 flex-shrink-0" />
                <input
                  value={q} onChange={(e) => setQ(e.target.value)}
                  placeholder="Search a course…"
                  aria-label="Search a course"
                  className="px-3 py-3 flex-1 outline-none text-gray-800"
                />
              </div>
              <button type="submit" className="btn-accent">Search <ArrowRight size={16} /></button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-3 mt-7"
          >
            <a href={s('hero.ctaLink', '/courses')} className="btn-ghost-light">{s('hero.ctaText', 'Explore courses')}</a>
            <a href="/admission" className="text-white/90 font-semibold inline-flex items-center gap-2 px-2 hover:text-white">
              Apply for admission <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-white/70">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="w-5 h-8 rounded-full border-2 border-white/50 flex items-start justify-center p-1">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="w-1 h-1.5 rounded-full bg-white/80" />
        </span>
      </div>
    </section>
  );
}
