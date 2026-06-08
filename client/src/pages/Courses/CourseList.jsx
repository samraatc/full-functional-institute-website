import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import CourseCard from '../../components/course/CourseCard';
import { CourseCardSkeleton } from '../../components/ui/Skeleton';
import { useGetCoursesQuery } from '../../api/courseApi';
import { containerVariants } from '../../utils/motionVariants';

const CATS = [
  { value: '', label: 'All' },
  { value: 'computer', label: 'Computer' },
  { value: 'university', label: 'University' },
  { value: 'vocational', label: 'Vocational' },
];

export default function CourseList() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || '');
  const [q, setQ] = useState(params.get('q') || '');

  useEffect(() => {
    setCategory(params.get('category') || '');
    setQ(params.get('q') || '');
  }, [params]);

  const { data, isLoading } = useGetCoursesQuery({ limit: 60, isActive: true });
  const all = data?.data || [];
  const term = q.trim().toLowerCase();
  const courses = all.filter((c) => {
    const matchCat = !category || c.category === category;
    const matchTerm = !term || `${c.title} ${c.code} ${c.subCategory || ''}`.toLowerCase().includes(term);
    return matchCat && matchTerm;
  });

  const applyCat = (val) => {
    const next = new URLSearchParams(params);
    if (val) next.set('category', val); else next.delete('category');
    setParams(next, { replace: true });
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(params);
    if (q.trim()) next.set('q', q.trim()); else next.delete('q');
    setParams(next, { replace: true });
  };

  return (
    <>
      <SEO title="Courses" path="/courses" />
      <PageHero
        title="Our courses"
        subtitle="Career-focused computer, university and vocational programmes."
        crumbs={[{ label: 'Courses' }]}
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-main">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {CATS.map((c) => (
                <button
                  key={c.value} onClick={() => applyCat(c.value)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${category === c.value ? 'bg-oxford text-white border-oxford' : 'bg-white text-gray-600 border-gray-300 hover:border-oxford'}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex items-center bg-white border border-gray-300 rounded-md overflow-hidden max-w-xs w-full focus-within:border-primary-600">
              <Search size={18} className="ml-3 text-gray-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" aria-label="Search courses" className="px-3 py-2.5 flex-1 outline-none text-sm" />
            </form>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <CourseCardSkeleton key={i} />)}
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-16 text-gray-400">No courses found. Try a different filter.</div>
          ) : (
            <motion.div
              variants={containerVariants} initial="hidden" animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {courses.map((c) => <CourseCard key={c._id} course={c} />)}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
