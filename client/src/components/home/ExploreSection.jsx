import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CARDS = [
  { title: 'About DCC Infotech', text: 'Our story, mission and the people behind the institute.', href: '/about',
    img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80' },
  { title: 'Placements', text: 'See where our students have built their careers.', href: '/placement',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80' },
  { title: 'Campus gallery', text: 'Labs, classrooms, events and ceremonies in pictures.', href: '/gallery',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80' },
  { title: 'Become a franchise', text: 'Partner with us to bring quality IT education to your town.', href: '/franchise',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80' },
];

export default function ExploreSection() {
  return (
    <section className="section-pad bg-primary-50">
      <div className="container-main">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-3xl sm:text-4xl text-oxford">Explore DCC Infotech</h2>
          <Link to="/about" className="ox-arrow-link hidden sm:inline-flex">More about us <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map((c) => (
            <Link key={c.title} to={c.href} className="ox-card group bg-white flex flex-col">
              <div className="ox-card-media"><img src={c.img} alt={c.title} loading="lazy" /></div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-xl text-oxford group-hover:text-primary-700 transition-colors">{c.title}</h3>
                <p className="text-sm text-gray-500 mt-2 flex-1">{c.text}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 mt-4">
                  Discover <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
