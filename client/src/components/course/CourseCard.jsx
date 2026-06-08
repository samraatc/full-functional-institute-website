import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import Badge from '../ui/Badge';
import { itemVariants } from '../../utils/motionVariants';

const CAT_LABEL = { computer: 'Computer', university: 'University', vocational: 'Vocational' };
const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80';

/** @param {{ course: object }} props */
export default function CourseCard({ course }) {
  if (!course) return null;
  const fee = course?.fees?.lumpsum;
  const feeDisplay = fee ? `₹${Number(fee).toLocaleString('en-IN')}` : 'Enquire';

  return (
    <motion.article variants={itemVariants} className="ox-card group h-full flex flex-col" role="article" aria-label={course.title}>
      <Link to={`/courses/${course.slug}`} className="flex flex-col h-full">
        <div className="ox-card-media">
          <img src={course.thumbnail || FALLBACK_IMG} alt={course.title} loading="lazy" />
          <div className="absolute top-3 left-3">
            <Badge color="navy">{CAT_LABEL[course.category] || course.category}</Badge>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display text-xl text-oxford leading-snug line-clamp-2">{course.title}</h3>
          <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
            {course.code && <span className="text-gray-300">·</span>}
            {course.code && <span className="font-mono text-xs">{course.code}</span>}
          </div>
          {course.description && (
            <p className="text-sm text-gray-500 mt-3 line-clamp-2">{course.description}</p>
          )}
          <div className="mt-auto pt-4 flex items-center justify-between">
            <span className="font-display text-lg text-primary-700 font-semibold">{feeDisplay}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-oxford group-hover:text-primary-600 transition-colors">
              View course <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
