import { Link } from 'react-router-dom';
import { GraduationCap, Award, Briefcase, ArrowRight } from 'lucide-react';

const CARDS = [
  { icon: GraduationCap, title: 'Job-oriented courses', text: 'Practical, industry-aligned curriculum across computer, university and vocational tracks.', href: '/courses' },
  { icon: Award, title: 'Recognised certificates', text: 'Verifiable certificates with a unique ID and QR code — checkable online any time.', href: '/certificate/verify' },
  { icon: Briefcase, title: 'Real placement support', text: 'Dedicated placement cell with a strong record of students placed in reputed firms.', href: '/placement' },
];

/** Three cards that overlap the bottom of the hero, Oxford-style. */
export default function FeatureCards() {
  return (
    <div className="container-main relative z-20 -mt-16 sm:-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CARDS.map((c) => (
          <Link
            key={c.title} to={c.href}
            data-aos="fade-up"
            className="group bg-white rounded-lg shadow-xl border-b-4 border-primary-600 p-6 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center mb-4">
              <c.icon size={24} />
            </div>
            <h3 className="font-display text-xl text-oxford mb-2">{c.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{c.text}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 mt-4 group-hover:gap-2 transition-all">
              Learn more <ArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
