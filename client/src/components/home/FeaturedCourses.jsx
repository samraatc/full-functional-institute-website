import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import CourseCard from '../course/CourseCard';
import { CourseCardSkeleton } from '../ui/Skeleton';
import { useGetCoursesQuery } from '../../api/courseApi';
import { containerVariants } from '../../utils/motionVariants';

export default function FeaturedCourses() {
  const { data, isLoading } = useGetCoursesQuery({ isFeatured: true, limit: 8, isActive: true });
  const featured = data?.data || [];

  return (
    <section className="section-pad bg-white">
      <div className="container-main">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="kicker">Our courses</span>
            <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3">Popular programmes</h2>
            <p className="text-gray-500 mt-2 max-w-xl">Hand-picked, career-focused courses our students love the most.</p>
          </div>
          <Link to="/courses" className="ox-arrow-link self-start sm:self-auto">View all courses <ArrowRight size={16} /></Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <CourseCardSkeleton key={i} />)}
          </div>
        ) : featured.length === 0 ? (
          <p className="text-gray-400">Courses will appear here once added by the admin.</p>
        ) : (
          <motion.div
            variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {featured.map((c) => <CourseCard key={c._id} course={c} />)}
          </motion.div>
        )}
      </div>
    </section>
  );
}
