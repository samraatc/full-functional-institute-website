import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  LayoutDashboard, BookOpen, UserCheck, Award, FileText,
  MessageSquare, Image, Building2, Briefcase, Star, Users,
  Settings, Handshake, ChevronLeft, ChevronRight, LogOut, X,
} from 'lucide-react';
import { sidebarLabelVariants } from '../../utils/motionVariants.js';
import { clearCredentials, selectCurrentUser } from '../../features/authSlice.js';
import { useLogoutMutation } from '../../api/adminApi.js';

const NAV = [
  { path: '/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/courses',      icon: BookOpen,         label: 'Courses' },
  { path: '/admissions',   icon: UserCheck,        label: 'Admissions' },
  { path: '/certificates', icon: Award,            label: 'Certificates' },
  { path: '/blogs',        icon: FileText,         label: 'Blogs' },
  { path: '/contacts',     icon: MessageSquare,    label: 'Contacts' },
  { path: '/gallery',      icon: Image,            label: 'Gallery' },
  { path: '/franchise',    icon: Building2,        label: 'Franchise' },
  { path: '/placements',   icon: Briefcase,        label: 'Placements' },
  { path: '/testimonials', icon: Star,             label: 'Testimonials' },
  { path: '/careers',      icon: Users,            label: 'Careers' },
  { path: '/collaborations', icon: Handshake,      label: 'Collaborations' },
  { path: '/settings',     icon: Settings,         label: 'Settings' },
];

const ICON_W = 64;
const FULL_W = 260;
const DRAWER_W = 280;

/**
 * @param {{ mode: 'drawer'|'icon'|'full', collapsed: boolean, onToggle: () => void,
 *           mobileOpen?: boolean, onNavClick?: () => void }} props
 */
export const Sidebar = ({ mode, collapsed, onToggle, mobileOpen = false, onNavClick }) => {
  const dispatchR = useDispatch();
  const navigate  = useNavigate();
  const user      = useSelector(selectCurrentUser);
  const [logout]  = useLogoutMutation();

  const isDrawer = mode === 'drawer';
  // Labels are visible when not collapsed (drawer is always expanded)
  const showLabels = !collapsed;
  const labelState = showLabels ? 'expanded' : 'collapsed';

  const width = isDrawer ? DRAWER_W : (collapsed ? ICON_W : FULL_W);
  const x = isDrawer ? (mobileOpen ? 0 : -DRAWER_W) : 0;

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch { /* ignore */ } finally {
      dispatchR(clearCredentials());
      navigate('/login', { replace: true });
      toast.info('Logged out');
    }
  };

  const handleNavClick = () => { if (onNavClick) onNavClick(); };

  return (
    <motion.aside
      initial={false}
      animate={{ width, x }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 h-screen bg-primary-900 flex flex-col z-[200] overflow-hidden
                  ${isDrawer ? 'shadow-2xl' : ''}`}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 flex-shrink-0">
        <motion.span
          variants={sidebarLabelVariants}
          animate={labelState}
          className="text-white font-bold text-base whitespace-nowrap font-display overflow-hidden"
        >
          DCC Admin
        </motion.span>

        {isDrawer ? (
          <button
            onClick={onToggle}
            className="text-white/60 hover:text-white p-1 rounded flex-shrink-0"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        ) : mode === 'full' ? (
          <button
            onClick={onToggle}
            className="text-white/60 hover:text-white p-1 rounded flex-shrink-0"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        ) : null /* icon mode: no toggle */}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden" aria-label="Admin navigation">
        {NAV.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={!showLabels ? item.label : undefined}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150
               ${isActive
                 ? 'bg-white/15 text-white border-r-2 border-primary-200'
                 : 'text-white/65 hover:text-white hover:bg-white/8'}`
            }
          >
            <item.icon size={18} className="flex-shrink-0" />
            <motion.span
              variants={sidebarLabelVariants}
              animate={labelState}
              className="whitespace-nowrap font-medium overflow-hidden"
            >
              {item.label}
            </motion.span>
          </NavLink>
        ))}
      </nav>

      {/* Footer: user + logout */}
      <div className="border-t border-white/10 px-4 py-4 flex-shrink-0">
        {showLabels && user && (
          <div className="mb-3 overflow-hidden">
            <p className="text-white text-xs font-semibold truncate">{user.name}</p>
            <p className="text-white/50 text-xs truncate capitalize">{user.role}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          title={!showLabels ? 'Logout' : undefined}
          className="flex items-center gap-2 text-white/60 hover:text-white
                     text-sm transition-colors duration-150 w-full"
          aria-label="Logout"
        >
          <LogOut size={16} className="flex-shrink-0" />
          <motion.span
            variants={sidebarLabelVariants}
            animate={labelState}
            className="whitespace-nowrap overflow-hidden"
          >
            Logout
          </motion.span>
        </button>
      </div>
    </motion.aside>
  );
};
