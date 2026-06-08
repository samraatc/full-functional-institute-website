import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import dayjs from 'dayjs';
import { CardSkeleton } from '../ui/Skeleton';
import { useGetBlogsQuery } from '../../api/blogApi';

const FALLBACK = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80';

export default function LatestBlogs() {
  const { data, isLoading } = useGetBlogsQuery({ limit: 4, isPublished: true });
  const posts = data?.data || [];

  if (!isLoading && posts.length === 0) return null;

  return (
    <section className="section-pad bg-primary-50">
      <div className="container-main">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="kicker">From the blog</span>
            <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3">Latest news & insights</h2>
          </div>
          <Link to="/blog" className="ox-arrow-link self-start sm:self-auto">View all news <ArrowRight size={16} /></Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
            : posts.map((p) => (
                <Link key={p._id} to={`/blog/${p.slug}`} className="ox-card group bg-white flex flex-col">
                  <div className="ox-card-media">
                    <img src={p.thumbnail?.url || p.thumbnail || FALLBACK} alt={p.title} loading="lazy" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary-600">{p.category}</span>
                    <h3 className="font-display text-lg text-oxford mt-2 leading-snug line-clamp-3 group-hover:text-primary-700 transition-colors">{p.title}</h3>
                    {p.publishedAt && <p className="text-xs text-gray-400 mt-auto pt-3">{dayjs(p.publishedAt).format('DD MMM YYYY')}</p>}
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
