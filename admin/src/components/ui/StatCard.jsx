import { motion } from 'framer-motion';
import { itemVariants } from '../../utils/motionVariants.js';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * @param {{ label: string, value: string|number, icon: React.ElementType, trend?: number, color?: string }} props
 */
export const StatCard = ({ label, value, icon: Icon, trend, color = 'text-primary-800' }) => (
  <motion.div variants={itemVariants} className="neu-card p-3 sm:p-5">
    <div className="flex items-start justify-between">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 truncate">{label}</p>
        <p className={`text-2xl sm:text-3xl font-extrabold mt-1 font-display ${color}`}>{value}</p>
      </div>
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 ml-2">
        <Icon size={18} className="text-primary-800 sm:w-5 sm:h-5" />
      </div>
    </div>
    {trend !== undefined && (
      <div className={`flex items-center gap-1 mt-2 text-xs font-medium
        ${trend >= 0 ? 'text-success' : 'text-danger'}`}>
        {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {Math.abs(trend)}% vs last month
      </div>
    )}
  </motion.div>
);
