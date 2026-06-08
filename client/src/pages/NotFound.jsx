import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" />
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-white">
        <p className="font-display text-7xl text-primary-200">404</p>
        <h1 className="font-display text-3xl text-oxford mt-2 mb-3">Page not found</h1>
        <p className="text-gray-500 max-w-md mb-7">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn-primary">Back to home</Link>
      </section>
    </>
  );
}
