import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import Logo from '../common/Logo';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const COL_ABOUT = [
  { label: 'About us', href: '/about' },
  { label: 'Placements', href: '/placement' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
];
const COL_STUDY = [
  { label: 'All courses', href: '/courses' },
  { label: 'Apply for admission', href: '/admission' },
  { label: 'Verify admission', href: '/admission/verify' },
  { label: 'Verify certificate', href: '/certificate/verify' },
  { label: 'Franchise enquiry', href: '/franchise' },
];

export default function Footer() {
  const { s } = useSiteSettings();
  const year = new Date().getFullYear();
  const socials = [
    { Icon: Facebook, url: s('social.facebook'), label: 'Facebook' },
    { Icon: Instagram, url: s('social.instagram'), label: 'Instagram' },
    { Icon: Youtube, url: s('social.youtube'), label: 'YouTube' },
    { Icon: Linkedin, url: s('social.linkedin'), label: 'LinkedIn' },
  ].filter((x) => x.url);

  return (
    <footer className="bg-oxford text-white/80">
      <div className="container-main py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">{s('about.short')}</p>
          {socials.length > 0 && (
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ Icon, url, label }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-white font-display text-lg mb-4">Institute</h3>
          <ul className="space-y-2.5 text-sm">
            {COL_ABOUT.map((l) => (
              <li key={l.href}><Link to={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-display text-lg mb-4">Study & verify</h3>
          <ul className="space-y-2.5 text-sm">
            {COL_STUDY.map((l) => (
              <li key={l.href}><Link to={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-display text-lg mb-4">Get in touch</h3>
          <ul className="space-y-3 text-sm">
            <li><a href={`tel:${s('contact.phone')}`} className="flex items-start gap-2.5 hover:text-white"><Phone size={16} className="mt-0.5 flex-shrink-0" /> {s('contact.phone')}</a></li>
            <li><a href={`mailto:${s('contact.email')}`} className="flex items-start gap-2.5 hover:text-white"><Mail size={16} className="mt-0.5 flex-shrink-0" /> {s('contact.email')}</a></li>
            <li className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 flex-shrink-0" /> {s('contact.address')}</li>
          </ul>
          <Link to="/admission" className="btn-accent mt-5 !py-2.5">Apply for admission</Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {year} {s('site.name', 'DCC Infotech')}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-white">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white">Terms</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
