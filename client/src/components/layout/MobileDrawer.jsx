import { AnimatePresence, motion } from 'framer-motion';
import { NavLink, Link } from 'react-router-dom';
import { X, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import Logo from '../common/Logo';
import { NAV_LINKS } from '../../constants';
import { drawerVariants, backdropVariants } from '../../utils/motionVariants';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const EXTRA = [
  { label: 'Verify Certificate', href: '/certificate/verify' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Careers', href: '/careers' },
];

export default function MobileDrawer({ open, onClose }) {
  const { s } = useSiteSettings();
  const socials = [
    { Icon: Facebook, url: s('social.facebook') },
    { Icon: Instagram, url: s('social.instagram') },
    { Icon: Youtube, url: s('social.youtube') },
    { Icon: Linkedin, url: s('social.linkedin') },
  ].filter((x) => x.url);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={backdropVariants} initial="initial" animate="animate" exit="exit"
            onClick={onClose} className="fixed inset-0 bg-black/50 z-[300] lg:hidden" aria-hidden="true"
          />
          <motion.aside
            variants={drawerVariants} initial="closed" animate="open" exit="closed"
            className="fixed top-0 left-0 h-full w-[82vw] max-w-[340px] bg-oxford text-white z-[310] flex flex-col lg:hidden"
            role="dialog" aria-label="Menu"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
              <Logo variant="light" />
              <button onClick={onClose} aria-label="Close menu" className="text-white/80 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href} to={link.href} end={link.href === '/'} onClick={onClose}
                  className={({ isActive }) =>
                    `block px-5 py-3 text-base font-semibold border-l-4 transition-colors ${isActive ? 'border-primary-400 text-white bg-white/10' : 'border-transparent text-white/85 hover:bg-white/5'}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 pt-2 border-t border-white/10">
                {EXTRA.map((link) => (
                  <Link key={link.href} to={link.href} onClick={onClose}
                    className="block px-5 py-2.5 text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="px-5 mt-3">
                <Link to="/admission" onClick={onClose} className="btn-accent w-full">Apply now</Link>
              </div>
            </nav>

            <div className="px-5 py-4 border-t border-white/15 space-y-2 text-sm text-white/80">
              <a href={`tel:${s('contact.phone')}`} className="flex items-center gap-2"><Phone size={14} /> {s('contact.phone')}</a>
              <a href={`mailto:${s('contact.email')}`} className="flex items-center gap-2"><Mail size={14} /> {s('contact.email')}</a>
              <p className="flex items-center gap-2"><MapPin size={14} /> {s('contact.address')}</p>
              {socials.length > 0 && (
                <div className="flex items-center gap-3 pt-2">
                  {socials.map(({ Icon, url }, i) => (
                    <a key={i} href={url} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
