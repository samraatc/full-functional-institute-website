import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Monitor, GraduationCap, Wrench } from 'lucide-react';
import { useGetCoursesQuery } from '../../api/courseApi';
import { fadeDownVariants } from '../../utils/motionVariants';

const COLUMNS = [
  { key: 'computer', title: 'Computer Courses', icon: Monitor },
  { key: 'university', title: 'University Courses', icon: GraduationCap },
  { key: 'vocational', title: 'Vocational Courses', icon: Wrench },
];

const QUICK_LINKS = [
  { label: 'All courses', href: '/courses' },
  { label: 'Apply for admission', href: '/admission' },
  { label: 'Verify a certificate', href: '/certificate/verify' },
  { label: 'Placement records', href: '/placement' },
];

export default function MegaMenu({ onNavigate }) {
  const { data, isLoading } = useGetCoursesQuery({ limit: 60, isActive: true });
  const courses = data?.data || [];
  const byCat = (cat) => courses.filter((c) => c.category === cat).slice(0, 6);

  return (
    <motion.div
      variants={fadeDownVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute top-full left-0 w-full bg-white text-gray-800 shadow-2xl border-t-4 border-primary-600"
      role="menu"
    >
      <div className="container-main py-8 grid grid-cols-4 gap-8">
        {COLUMNS.map((col) => {
          const items = byCat(col.key);
          return (
            <div key={col.key}>
              <div className="flex items-center gap-2 mb-3 text-primary-700">
                <col.icon size={18} />
                <h3 className="font-display text-lg text-oxford">{col.title}</h3>
              </div>
              <ul className="space-y-1.5">
                {isLoading && <li className="text-sm text-gray-400">Loading…</li>}
                {!isLoading && items.length === 0 && (
                  <li className="text-sm text-gray-400">Coming soon</li>
                )}
                {items.map((c) => (
                  <li key={c._id}>
                    <Link
                      to={`/courses/${c.slug}`}
                      onClick={onNavigate}
                      className="group flex items-start justify-between gap-2 text-sm text-gray-600 hover:text-primary-700"
                    >
                      <span>
                        <span className="font-medium block">{c.title}</span>
                        <span className="text-xs text-gray-400">{c.duration}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div className="bg-primary-50 rounded-md p-5">
          <h3 className="font-display text-lg text-oxford mb-3">Quick links</h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((q) => (
              <li key={q.href}>
                <Link
                  to={q.href}
                  onClick={onNavigate}
                  className="flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-800"
                >
                  <ArrowRight size={14} /> {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
