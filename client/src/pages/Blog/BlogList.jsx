import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import { CardSkeleton } from '../../components/ui/Skeleton';
import { useGetBlogsQuery } from '../../api/blogApi';

const FALLBACK = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80';

export default function BlogList() {
  const { data, isLoading } = useGetBlogsQuery({ limit: 24, isPublished: true });
  const posts = data?.data || [];

  return (
    <>
      <SEO title="Blog" path="/blog" />
      <PageHero title="News & insights" subtitle="Tips, updates and stories from DCC Infotech." crumbs={[{ label: 'Blog' }]}
        image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=2000&q=80" />
      <section className="section-pad bg-white">
        <div className="container-main">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : posts.length === 0 ? (
            <p className="text-center text-gray-400 py-16">No posts published yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <Link key={p._id} to={`/blog/${p.slug}`} className="ox-card group bg-white flex flex-col">
                  <div className="ox-card-media"><img src={p.thumbnail?.url || p.thumbnail || FALLBACK} alt={p.title} loading="lazy" /></div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary-600">{p.category}</span>
                    <h3 className="font-display text-xl text-oxford mt-2 leading-snug line-clamp-2 group-hover:text-primary-700 transition-colors">{p.title}</h3>
                    {p.excerpt && <p className="text-sm text-gray-500 mt-2 line-clamp-3">{p.excerpt}</p>}
                    <p className="text-xs text-gray-400 mt-auto pt-3">{p.author} · {p.publishedAt ? dayjs(p.publishedAt).format('DD MMM YYYY') : ''}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
