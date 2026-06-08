import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Handshake, ArrowRight } from 'lucide-react';
import { useGetCollaborationsQuery } from '../../api/miscApi';
import { Skeleton } from '../ui/Skeleton';
import { containerVariants, itemVariants } from '../../utils/motionVariants';

export default function Collaborations() {
  const { data, isLoading } = useGetCollaborationsQuery();
  const items = data?.data || [];
  if (!isLoading && items.length === 0) return null;

  return (
    <section className="section-pad bg-white">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="kicker justify-center" style={{ color: '#F77F00' }}>Collaborations</span>
          <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3">Our partners &amp; collaborations</h2>
          <p className="text-gray-500 mt-2">We work with hiring companies, universities and certification bodies to open doors for our students.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-lg" />)}
          </div>
        ) : (
          <motion.div
            variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {items.map((c) => {
              const card = (
                <div className="h-24 bg-white border border-gray-200 rounded-lg flex items-center justify-center p-4 transition-all duration-300 hover:border-[#F77F00] hover:shadow-md">
                  {c.logoUrl ? (
                    <img src={c.logoUrl} alt={c.name} title={c.name} loading="lazy"
                         className="max-h-12 max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition" />
                  ) : (
                    <span className="font-display text-oxford text-center text-sm">{c.name}</span>
                  )}
                </div>
              );
              return (
                <motion.div key={c._id} variants={itemVariants}>
                  {c.website ? <a href={c.website} target="_blank" rel="noreferrer">{card}</a> : card}
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Warm CTA (red→orange) for review */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
          <Link to="/franchise" className="btn-warm"><Handshake size={16} /> Become a partner</Link>
          <Link to="/contact" className="btn-orange">Collaborate with us <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
