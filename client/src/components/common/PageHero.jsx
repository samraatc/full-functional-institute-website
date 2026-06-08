import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ParallaxBlurImage from './ParallaxBlurImage';

const DEFAULT_BG = 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=2000&q=80';

/**
 * Oxford-style inner-page header: blurred parallax image, title + subtitle,
 * and a breadcrumb. Content sits transparent over the image.
 * @param {{ title: string, subtitle?: string, image?: string, crumbs?: {label:string,href?:string}[] }} props
 */
export default function PageHero({ title, subtitle, image = DEFAULT_BG, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden">
      <ParallaxBlurImage image={image} blur={3} speed={0.28} overlay="linear-gradient(rgba(0,22,49,0.8), rgba(0,33,71,0.7))" />
      <div className="container-main relative z-10 py-16 lg:py-24 text-white">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-sm text-white/70 mb-4">
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} />
              {c.href ? <Link to={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-3xl">{title}</h1>
        {subtitle && <p className="text-white/85 mt-4 max-w-2xl text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
