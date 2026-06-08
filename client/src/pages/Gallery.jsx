import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { Skeleton } from '../components/ui/Skeleton';
import Badge from '../components/ui/Badge';
import { useGetGalleryQuery } from '../api/miscApi';
import { GALLERY_CATEGORIES } from '../constants';
import { backdropVariants } from '../utils/motionVariants';

export default function Gallery() {
  const [cat, setCat] = useState('');
  const { data, isLoading } = useGetGalleryQuery({ limit: 100 });
  const all = data?.data || [];
  const images = cat ? all.filter((g) => g.category === cat) : all;
  const [active, setActive] = useState(null);

  // Parallax offset for the blurred background inside the modal
  const scrollerRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const rafRef = useRef(null);

  const onModalScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const top = scrollerRef.current?.scrollTop || 0;
      setOffset(top);
    });
  };

  useEffect(() => {
    if (!active) setOffset(0);
  }, [active]);

  return (
    <>
      <SEO title="Gallery" path="/gallery" />
      <PageHero title="Campus gallery" subtitle="Moments from our labs, classrooms, events and ceremonies." crumbs={[{ label: 'Gallery' }]}
        image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2000&q=80" />

      <section className="section-pad bg-white">
        <div className="container-main">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button onClick={() => setCat('')} className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${!cat ? 'bg-oxford text-white border-oxford' : 'bg-white text-gray-600 border-gray-300 hover:border-oxford'}`}>All</button>
            {GALLERY_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-semibold border capitalize transition-colors ${cat === c ? 'bg-oxford text-white border-oxford' : 'bg-white text-gray-600 border-gray-300 hover:border-oxford'}`}>{c}</button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-lg overflow-hidden border border-gray-200">
                  <Skeleton className="aspect-[4/3]" />
                  <div className="p-4"><Skeleton className="h-4 w-2/3" /></div>
                </div>
              ))}
            </div>
          ) : images.length === 0 ? (
            <p className="text-center text-gray-400 py-16">No images in this category yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {images.map((g) => (
                <button key={g._id} onClick={() => setActive(g)}
                        className="ox-card group bg-white text-left flex flex-col">
                  <div className="ox-card-media aspect-[4/3]">
                    <img src={g.imageUrl} alt={g.altText || g.title || 'Gallery image'} loading="lazy" />
                    <div className="absolute top-3 left-3">
                      <Badge color="navy" className="capitalize">{g.category}</Badge>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-display text-lg text-oxford leading-snug line-clamp-2 group-hover:text-primary-700 transition-colors">
                      {g.title || 'Untitled'}
                    </h3>
                    {g.description && <p className="text-sm text-gray-500 mt-1 line-clamp-2">{g.description}</p>}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Full-screen detail: blurred parallax bg · image on top · content below ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            ref={scrollerRef}
            onScroll={onModalScroll}
            variants={backdropVariants} initial="initial" animate="animate" exit="exit"
            className="fixed inset-0 z-[400] overflow-y-auto bg-black"
            onClick={() => setActive(null)}
          >
            {/* Blurred parallax background (same image), fixed to viewport, drifts on scroll */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <div
                className="parallax-layer absolute inset-0"
                style={{ transform: `translate3d(0, ${offset * 0.35}px, 0) scale(1.25)` }}
              >
                <img src={active.imageUrl} alt="" className="w-full h-full object-cover" style={{ filter: 'blur(22px)' }} />
              </div>
              <div className="absolute inset-0 bg-black/75" />
            </div>

            {/* Close button */}
            <button onClick={() => setActive(null)} aria-label="Close"
                    className="fixed top-4 right-4 z-[402] w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-sm">
              <X size={22} />
            </button>

            {/* Foreground content */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 min-h-full flex flex-col items-center"
            >
              {/* Sharp image on top */}
              <div className="w-full flex items-center justify-center p-3 sm:p-6 pt-16">
                <img
                  src={active.imageUrl}
                  alt={active.altText || active.title || 'Gallery image'}
                  className="max-w-full max-h-[75vh] w-auto object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Content below the image */}
              <div className="w-full max-w-3xl px-5 sm:px-8 pb-20 text-center">
                <Badge color="accent" className="capitalize">{active.category}</Badge>
                <h2 className="font-display text-2xl sm:text-3xl text-white mt-3">{active.title || 'Untitled'}</h2>
                {active.description ? (
                  <p className="text-white/85 leading-relaxed mt-4 whitespace-pre-line text-left sm:text-center">
                    {active.description}
                  </p>
                ) : (
                  <p className="text-white/50 mt-4 text-sm">No description provided.</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
