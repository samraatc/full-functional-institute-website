// ── Roles ──
export const ROLES = {
  SUPERADMIN: 'superadmin',
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
};

// ── Admission statuses ──
export const ADMISSION_STATUS = {
  PENDING: 'pending',
  ENROLLED: 'enrolled',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
};

// ── Course categories ──
export const COURSE_CATEGORIES = [
  { value: 'computer',    label: 'Computer Courses' },
  { value: 'university',  label: 'University Courses' },
  { value: 'vocational',  label: 'Vocational Courses' },
];

// ── Nav links ──
export const NAV_LINKS = [
  { label: 'Home',        href: '/' },
  { label: 'Courses',     href: '/courses', hasMegaMenu: true },
  { label: 'Admission',   href: '/admission' },
  { label: 'About',       href: '/about' },
  { label: 'Placement',   href: '/placement' },
  { label: 'Franchise',   href: '/franchise' },
  { label: 'Blog',        href: '/blog' },
  { label: 'Contact',     href: '/contact' },
];

// ── Company info ──
export const COMPANY = {
  name: 'DCC Infotech',
  phone: '+91 9934903689',
  email: 'info@dccinfotech.com',
  address: 'Jehanabad, Bihar, India',
  whatsapp: '919934903689',
  established: '2004',
  students: '10580',
  placed: '3259',
  courses: '25+',
};

// ── Max file sizes ──
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_PHOTO_SIZE = 2 * 1024 * 1024; // 2MB

// ── Gallery categories ──
export const GALLERY_CATEGORIES = [
  'events', 'lab', 'classroom', 'ceremonies', 'awards', 'other',
];
