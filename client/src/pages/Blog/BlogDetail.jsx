import { useParams, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import { DetailSkeleton } from '../../components/common/PageSkeleton';
import { useGetBlogBySlugQuery } from '../../api/blogApi';

export default function BlogDetail() {
  const { slug } = useParams();
  const { data, isLoading, isError } = useGetBlogBySlugQuery(slug);
  const post = data?.data;

  if (isLoading) return <DetailSkeleton />;
  if (isError || !post) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-3xl text-oxford mb-2">Post not found</h1>
        <Link to="/blog" className="ox-arrow-link mt-3">Back to blog</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={post.title} description={post.excerpt} path={`/blog/${slug}`} image={post.thumbnail?.url || post.thumbnail} />
      <PageHero title={post.title} subtitle={`${post.author} · ${post.publishedAt ? dayjs(post.publishedAt).format('DD MMM YYYY') : ''}`}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.category }]}
        image={post.thumbnail?.url || post.thumbnail || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=2000&q=80'} />
      <article className="section-pad bg-white">
        <div className="container-main max-w-3xl">
          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-oxford prose-a:text-primary-700"
            dangerouslySetInnerHTML={{ __html: post.content || '' }} />
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-gray-200">
              {post.tags.map((t) => <span key={t} className="px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium">#{t}</span>)}
            </div>
          )}
          <div className="mt-10"><Link to="/blog" className="ox-arrow-link">← Back to all posts</Link></div>
        </div>
      </article>
    </>
  );
}
