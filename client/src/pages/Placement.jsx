import { Briefcase, Building2, MapPin } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { CardSkeleton } from '../components/ui/Skeleton';
import { useGetPlacementsQuery } from '../api/miscApi';

export default function Placement() {
  const { data, isLoading } = useGetPlacementsQuery({ limit: 60 });
  const placements = data?.data || [];

  return (
    <>
      <SEO title="Placements" path="/placement" />
      <PageHero title="Our placements" subtitle="Where hard work meets opportunity — meet some of our placed students." crumbs={[{ label: 'Placement' }]}
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80" />
      <section className="section-pad bg-white">
        <div className="container-main">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : placements.length === 0 ? (
            <p className="text-center text-gray-400 py-16">Placement records will appear here soon.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {placements.map((p) => (
                <div key={p._id} className="bg-white border border-gray-200 rounded-lg p-5 text-center hover:shadow-md transition-shadow">
                  {p.photo?.url ? (
                    <img src={p.photo.url} alt={p.studentName} className="w-20 h-20 rounded-full object-cover mx-auto mb-3" loading="lazy" />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-oxford text-white flex items-center justify-center text-2xl font-display mx-auto mb-3">{p.studentName?.[0]}</div>
                  )}
                  <h3 className="font-display text-lg text-oxford">{p.studentName}</h3>
                  <p className="text-sm text-primary-700 font-semibold flex items-center justify-center gap-1 mt-1"><Briefcase size={14} /> {p.designation}</p>
                  <p className="text-sm text-gray-500 flex items-center justify-center gap-1 mt-1"><Building2 size={14} /> {p.company}</p>
                  {p.location && <p className="text-xs text-gray-400 flex items-center justify-center gap-1 mt-1"><MapPin size={12} /> {p.location}</p>}
                  <div className="flex items-center justify-center gap-2 mt-3 text-xs">
                    {p.package && <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold">{p.package}</span>}
                    {p.batch && <span className="px-2 py-1 rounded-full bg-primary-50 text-primary-700 font-semibold">Batch {p.batch}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
