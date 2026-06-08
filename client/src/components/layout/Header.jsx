import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Menu, ChevronDown, Phone, X, BadgeCheck, Building2, Briefcase } from 'lucide-react';
import Logo from '../common/Logo';
import MegaMenu from './MegaMenu';
import MobileDrawer from './MobileDrawer';
import { NAV_LINKS } from '../../constants';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const SUPP_LINKS = [
  { label: 'Verify Certificate', href: '/certificate/verify', icon: BadgeCheck },
  { label: 'Franchise', href: '/franchise', icon: Building2 },
  { label: 'Careers', href: '/careers', icon: Briefcase },
];

export default function Header() {
  const { s } = useSiteSettings();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setSearchOpen(false); setMegaOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMega = () => { clearTimeout(closeTimer.current); setMegaOpen(true); };
  const closeMega = () => { closeTimer.current = setTimeout(() => setMegaOpen(false), 150); };

  const submitSearch = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/courses?q=${encodeURIComponent(query.trim())}`);
    setQuery('');
  };

  return (
    <header className={`sticky top-0 z-[200] bg-oxford text-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      {/* ── Top bar ── */}
      <div className="container-main">
        <div className="flex items-center justify-between gap-4 py-3 lg:py-4">
          <Logo variant="light" />

          {/* Desktop supplementary cluster */}
          <div className="hidden lg:flex items-center gap-5">
            <a href={`tel:${s('contact.phone')}`} className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
              <Phone size={15} /> {s('contact.phone')}
            </a>
            <span className="w-px h-5 bg-white/20" />
            {SUPP_LINKS.map((l) => (
              <Link key={l.href} to={l.href} className="text-sm text-white/80 hover:text-white">{l.label}</Link>
            ))}
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="text-white/80 hover:text-white">
              <Search size={18} />
            </button>
            <Link to="/admission" className="btn-accent !py-2 !px-5">Apply now</Link>
          </div>

          {/* Mobile cluster */}
          <div className="flex items-center gap-1 lg:hidden">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="p-2 text-white/90 hover:text-white">
              <Search size={20} />
            </button>
            <button onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="p-2 text-white/90 hover:text-white">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Main nav bar (desktop) ── */}
      <nav className="hidden lg:block border-t border-white/15 relative" aria-label="Primary">
        <div className="container-main">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.hasMegaMenu ? (
                <li key={link.href} onMouseEnter={openMega} onMouseLeave={closeMega}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-4 py-3.5 text-sm font-semibold transition-colors ${isActive || megaOpen ? 'text-primary-200' : 'text-white/90 hover:text-white'}`}
                    aria-expanded={megaOpen}
                  >
                    {link.label}
                    <ChevronDown size={15} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                </li>
              ) : (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    end={link.href === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3.5 text-sm font-semibold transition-colors ${isActive ? 'text-primary-200' : 'text-white/90 hover:text-white'}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <div onMouseEnter={openMega} onMouseLeave={closeMega}>
              <MegaMenu onNavigate={() => setMegaOpen(false)} />
            </div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Search overlay ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] bg-oxford-dark/95 backdrop-blur-md flex items-start justify-center pt-28 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.form
              initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} onSubmit={submitSearch}
              className="w-full max-w-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-2xl text-white">Search courses</h2>
                <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-white/70 hover:text-white">
                  <X size={26} />
                </button>
              </div>
              <div className="flex items-center bg-white rounded-md overflow-hidden">
                <input
                  autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Tally, DCA, Web Development…"
                  className="flex-1 px-5 py-4 text-lg text-gray-800 outline-none"
                  aria-label="Search query"
                />
                <button type="submit" className="bg-primary-600 text-white px-6 py-4 font-semibold hover:bg-primary-700">
                  <Search size={20} />
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
