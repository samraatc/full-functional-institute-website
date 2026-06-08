import { motion } from 'framer-motion';
import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { UserCheck, Clock, Award, MessageSquare } from 'lucide-react';
import { containerVariants } from '../utils/motionVariants.js';
import { StatCard } from '../components/ui/StatCard.jsx';
import { useGetAdmissionsQuery, useGetContactsQuery, useGetCertificatesQuery } from '../api/adminApi.js';
import dayjs from 'dayjs';

// Build last-6-month labels
const last6Months = Array.from({ length: 6 }, (_, i) =>
  dayjs().subtract(5 - i, 'month').format('MMM')
);

const PIE_COLORS = ['#1E3A5F', '#2E86AB', '#5aaec8', '#a8d8ea'];

export default function Dashboard() {
  const { data: admissions } = useGetAdmissionsQuery({ limit: 200 });
  const { data: contacts }   = useGetContactsQuery({ limit: 5, status: 'new' });
  const { data: certs }      = useGetCertificatesQuery({ limit: 1 });

  const allAdmissions = admissions?.data || [];
  const total    = admissions?.pagination?.total || 0;
  const enrolled = allAdmissions.filter((a) => a.status === 'enrolled').length;
  const pending  = allAdmissions.filter((a) => a.status === 'pending').length;
  const newContacts = contacts?.pagination?.total || 0;

  // Monthly trend (last 6 months)
  const trendData = last6Months.map((month) => ({
    month,
    admissions: allAdmissions.filter((a) =>
      dayjs(a.createdAt).format('MMM') === month
    ).length,
  }));

  // Category breakdown
  const categoryData = ['computer', 'university', 'vocational'].map((cat) => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: allAdmissions.filter((a) => a.courseId?.category === cat).length || 0,
  })).filter((d) => d.value > 0);

  const stats = [
    { label: 'Total Admissions', value: total,       icon: UserCheck,     trend: 12 },
    { label: 'Enrolled',         value: enrolled,    icon: Award,         trend: 8  },
    { label: 'Pending',          value: pending,     icon: Clock,         color: 'text-warning' },
    { label: 'New Enquiries',    value: newContacts, icon: MessageSquare, color: 'text-primary-600' },
  ];

  return (
    <div>
      {/* Stat cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8"
      >
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Enrollment trend */}
        <div className="neu-card p-3 sm:p-5">
          <h3 className="text-sm font-bold text-primary-800 mb-4">Enrollment Trend (6 months)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c5ccd5" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: '#e8edf2', border: 'none', borderRadius: 10, boxShadow: '4px 4px 8px #c5ccd5' }}
              />
              <Line
                type="monotone"
                dataKey="admissions"
                stroke="#1E3A5F"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#1E3A5F' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category pie */}
        <div className="neu-card p-3 sm:p-5">
          <h3 className="text-sm font-bold text-primary-800 mb-4">Admissions by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#e8edf2', border: 'none', borderRadius: 10 }} />
                <Legend iconType="circle" iconSize={10} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-gray-400 text-sm">
              No data yet
            </div>
          )}
        </div>
      </div>

      {/* Recent admissions */}
      {allAdmissions.length > 0 && (
        <div className="neu-card p-3 sm:p-5 mt-4 sm:mt-6">
          <h3 className="text-sm font-bold text-primary-800 mb-4">Recent Admissions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-400 border-b border-gray-200">
                  <th className="pb-2 pr-4">Reg No</th>
                  <th className="pb-2 pr-4">Student</th>
                  <th className="pb-2 pr-4">Course</th>
                  <th className="pb-2 pr-4">Date</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {allAdmissions.slice(0, 5).map((a) => (
                  <tr key={a._id} className="hover:bg-primary-50 transition-colors">
                    <td className="py-2 pr-4 font-mono text-xs text-primary-600">{a.regNo}</td>
                    <td className="py-2 pr-4 font-medium">{a.studentName}</td>
                    <td className="py-2 pr-4 text-gray-500">{a.courseId?.title || '—'}</td>
                    <td className="py-2 pr-4 text-gray-400">{dayjs(a.createdAt).format('DD MMM')}</td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize
                        ${a.status === 'enrolled' ? 'bg-green-100 text-green-800'
                          : a.status === 'rejected' ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
