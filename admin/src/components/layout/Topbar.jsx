import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Bell, Menu } from 'lucide-react';
import { selectCurrentUser } from '../../features/authSlice.js';

const LABELS = {
  '/dashboard': 'Dashboard',    '/courses':      'Courses',
  '/admissions':'Admissions',   '/certificates': 'Certificates',
  '/blogs':     'Blogs',        '/contacts':     'Contacts',
  '/gallery':   'Gallery',      '/franchise':    'Franchise',
  '/placements':'Placements',   '/testimonials': 'Testimonials',
  '/careers':   'Careers',      '/settings':     'Settings',
  '/collaborations': 'Collaborations',
};

export const Topbar = ({ mode = 'full', onMenuClick }) => {
  const { pathname } = useLocation();
  const user = useSelector(selectCurrentUser);
  const title = LABELS[pathname] || LABELS[`/${pathname.split('/')[1]}`] || 'Admin';
  const isDrawer = mode === 'drawer';

  return (
    <header
      className={`sticky top-0 h-14 sm:h-16 bg-neu-bg/90 backdrop-blur-md border-b border-gray-200
                 z-[150] flex items-center justify-between px-3 sm:px-6 flex-shrink-0`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger only in drawer mode */}
        {isDrawer && (
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors -ml-1"
            aria-label="Open menu"
          >
            <Menu size={20} className="text-primary-800" />
          </button>
        )}
        <h1 className="text-base sm:text-lg font-bold text-primary-800 font-display truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button className="p-1.5 sm:p-2 neu-btn shadow-neu-sm rounded-full" aria-label="Notifications">
          <Bell size={16} className="text-gray-600" />
        </button>
        {user && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary-800 flex items-center
                            justify-center text-white text-xs font-bold shadow-neu-sm">
              {user.name?.[0]?.toUpperCase()}
            </div>
            <span className="hidden md:block text-sm font-medium text-gray-700">{user.name}</span>
          </div>
        )}
      </div>
    </header>
  );
};
