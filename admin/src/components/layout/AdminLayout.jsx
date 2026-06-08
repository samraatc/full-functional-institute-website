import { useState, useEffect, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { Topbar } from './Topbar.jsx';

// Per INSTRUCTIONS §7.3 / §10.4:
//   < md (768)      → off-canvas drawer (hamburger), content full width
//   md – xl (1280)  → icon-only collapsed sidebar (64px), no toggle
//   ≥ xl (1280)     → full expandable sidebar (260px), user-toggleable
const MD = 768;
const XL = 1280;
const ICON_W = 64;
const FULL_W = 260;

const getMode = (w) => (w < MD ? 'drawer' : w < XL ? 'icon' : 'full');

export default function AdminLayout() {
  const [mode, setMode] = useState(() => getMode(window.innerWidth));
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem('sidebar-collapsed') === 'true'; }
    catch { return false; }
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track viewport → derive layout mode
  useEffect(() => {
    const onResize = () => {
      const next = getMode(window.innerWidth);
      setMode(next);
      if (next !== 'drawer') setMobileOpen(false); // ensure drawer closed off-mobile
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Persist collapse preference (only meaningful in full mode)
  useEffect(() => {
    if (mode === 'full') localStorage.setItem('sidebar-collapsed', String(collapsed));
  }, [collapsed, mode]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mode === 'drawer' && mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mode, mobileOpen]);

  const handleToggle = useCallback(() => {
    if (mode === 'drawer') setMobileOpen((v) => !v);
    else if (mode === 'full') setCollapsed((v) => !v);
    // icon mode has no toggle
  }, [mode]);

  const closeDrawer = useCallback(() => setMobileOpen(false), []);

  // How wide the content must be offset to clear the fixed sidebar
  const contentLeft =
    mode === 'drawer' ? 0 : mode === 'icon' ? ICON_W : (collapsed ? ICON_W : FULL_W);

  // Visual collapsed state for the sidebar itself
  const sidebarCollapsed = mode === 'icon' ? true : mode === 'full' ? collapsed : false;

  return (
    <div className="min-h-screen bg-neu-bg">
      {/* Mobile drawer backdrop */}
      {mode === 'drawer' && mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[190] transition-opacity duration-300"
          onClick={closeDrawer}
          aria-hidden="true"
        />
      )}

      <Sidebar
        mode={mode}
        collapsed={sidebarCollapsed}
        onToggle={handleToggle}
        mobileOpen={mobileOpen}
        onNavClick={closeDrawer}
      />

      {/* Content column — offset to the right of the fixed sidebar.
          Topbar is sticky INSIDE this column, so content always flows
          beneath it (no fragile padding-top math, nothing clipped). */}
      <div
        className="flex flex-col min-h-screen min-w-0 transition-[margin] duration-300"
        style={{ marginLeft: contentLeft }}
      >
        <Topbar mode={mode} onMenuClick={handleToggle} />
        <main className="flex-1 w-full max-w-full overflow-x-hidden p-3 sm:p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
