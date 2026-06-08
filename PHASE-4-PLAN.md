# DCC Infotech — Phase 4 Admin Panel Build Plan
**Version:** 1.0 | **Date:** June 2026  
**Status:** Ready to Build — awaiting Phase 3 exit verification

---

## Phase 4 Objective
Build the complete admin panel at `admin.dccinfotech.com` with secure JWT login, role-based navigation, collapsible Framer Motion sidebar, live dashboard with Recharts analytics, and full CRUD for all 12 data collections.

## Prerequisites Before Starting
- Phase 3 exit verification passed ✅
- At least 3 courses seeded via `server/scripts/seed.js`
- `admin.dccinfotech.com` resolving correctly (Vercel custom domain)

---

## File Structure (admin/)

```
admin/
├── package.json          ← Ant Design, Recharts, React Quill, Dropzone + shared deps
├── vite.config.js
├── tailwind.config.js    ← Same neumorphism tokens as client/
├── index.html
├── .env.example
└── src/
    ├── main.jsx          ← Redux + HelmetProvider + BrowserRouter + ToastContainer
    ├── App.jsx           ← ProtectedRoute gate → AdminLayout → lazy pages
    ├── app/
    │   └── store.js
    ├── api/              ← Shared RTK Query slices (same pattern as client)
    ├── features/
    │   └── authSlice.js
    ├── utils/
    │   └── motionVariants.js  ← Copy from client (same variants)
    ├── components/
    │   ├── layout/
    │   │   ├── AdminLayout.jsx      ← Sidebar + Topbar + Outlet
    │   │   ├── Sidebar.jsx          ← Collapsible motion.aside
    │   │   ├── SidebarItem.jsx      ← NavLink + Radix Tooltip on collapse
    │   │   └── Topbar.jsx           ← Breadcrumb + user avatar + logout
    │   └── ui/
    │       ├── AdminTable.jsx       ← Ant Design Table wrapper (neu styling)
    │       ├── SearchInput.jsx      ← Debounced search field
    │       ├── StatusFilter.jsx     ← Dropdown filter
    │       ├── ConfirmDialog.jsx    ← Radix AlertDialog for delete confirmations
    │       ├── StatCard.jsx         ← Dashboard metric card with trend
    │       └── PageHeader.jsx       ← Title + breadcrumb + action button
    └── pages/
        ├── Login.jsx               ← Email + password form, RTK mutation
        ├── Dashboard.jsx           ← Stats + Recharts (line + pie)
        ├── Courses/
        │   ├── CourseList.jsx       ← Table with search, toggle, edit, delete
        │   └── CourseForm.jsx       ← Add / Edit modal (React Hook Form + Zod)
        ├── Admissions/
        │   ├── AdmissionList.jsx    ← Table with status filter + status change
        │   └── AdmissionDetail.jsx ← Full student detail view
        ├── Certificates/
        │   ├── CertList.jsx         ← Table + issue + revoke
        │   └── IssueCertModal.jsx   ← Issue cert form
        ├── Blogs/
        │   ├── BlogList.jsx         ← Table with publish toggle
        │   └── BlogEditor.jsx       ← React Quill rich text editor
        ├── Contacts/
        │   └── ContactList.jsx      ← Inbox-style, mark read/replied
        ├── Gallery/
        │   └── GalleryManager.jsx   ← React Dropzone + grid + delete
        ├── Franchise/
        │   └── FranchiseList.jsx    ← Table + approve action + map view
        ├── Placements/
        │   └── PlacementManager.jsx ← CRUD + photo upload
        ├── Testimonials/
        │   └── TestimonialManager.jsx ← CRUD + approve/reject
        ├── Careers/
        │   └── CareerManager.jsx    ← CRUD + applications inbox
        └── Settings/
            └── SiteSettings.jsx     ← Key-value editor for all settings groups
```

---

## Step-by-Step Build Order

### Step 1 — Admin App Setup
```bash
cd admin
npm install antd @ant-design/icons recharts react-quill react-dropzone dayjs
npm install framer-motion react-router-dom @reduxjs/toolkit react-redux
npm install react-hook-form zod @hookform/resolvers axios react-toastify
npm install @radix-ui/react-tooltip @radix-ui/react-alert-dialog
npm install -D tailwindcss postcss autoprefixer vite @vitejs/plugin-react
```
Copy `tailwind.config.js` from `client/` — same neumorphism tokens.
Copy `utils/motionVariants.js` from `client/src/utils/`.

### Step 2 — Auth + Protected Route
```jsx
// admin/src/components/routes/ProtectedRoute.jsx
// If !isLoggedIn → redirect to /login
// If role not in allowedRoles → show 403

// admin/src/pages/Login.jsx
// POST /api/auth/login → dispatch setCredentials → navigate /dashboard
// On error → toast.error
```

### Step 3 — Admin Layout + Collapsible Sidebar
```jsx
// Sidebar state stored in localStorage key 'sidebar-collapsed'
// Default: expanded (260px)
// Collapsed: 64px (icon-only)
// Labels animate out with sidebarLabelVariants (opacity 0, x -10)
// Each nav item: Radix Tooltip showing label when collapsed
// Active route: bg-white/20 + border-r-2 border-white highlight
// Bottom: user name + logout button

const NAV_ITEMS = [
  { path: '/dashboard',    icon: LayoutDashboard, label: 'Dashboard',   roles: ['superadmin','admin','editor','viewer'] },
  { path: '/courses',      icon: BookOpen,         label: 'Courses',     roles: ['superadmin','admin','editor'] },
  { path: '/admissions',   icon: UserCheck,        label: 'Admissions',  roles: ['superadmin','admin'] },
  { path: '/certificates', icon: Award,            label: 'Certificates',roles: ['superadmin','admin'] },
  { path: '/blogs',        icon: FileText,         label: 'Blogs',       roles: ['superadmin','admin','editor'] },
  { path: '/contacts',     icon: MessageSquare,    label: 'Contacts',    roles: ['superadmin','admin'] },
  { path: '/gallery',      icon: Image,            label: 'Gallery',     roles: ['superadmin','admin','editor'] },
  { path: '/franchise',    icon: Building2,        label: 'Franchise',   roles: ['superadmin','admin'] },
  { path: '/placements',   icon: Briefcase,        label: 'Placements',  roles: ['superadmin','admin'] },
  { path: '/testimonials', icon: Star,             label: 'Testimonials',roles: ['superadmin','admin'] },
  { path: '/careers',      icon: Users,            label: 'Careers',     roles: ['superadmin','admin'] },
  { path: '/settings',     icon: Settings,         label: 'Settings',    roles: ['superadmin'] },
];
```

### Step 4 — Dashboard with Recharts
```jsx
// Dashboard stat cards (4 top): Total Admissions, Enrolled, Pending, Contacts
// Each card: RTK Query count data + Framer Motion stagger
// Line chart: Monthly admissions trend (last 6 months)
// Pie chart: Admissions by course category
// Recent admissions table: last 5 entries

// Recharts config:
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
         CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
// Colors: primary-800 (#1E3A5F) for line, primary-200/400/600 for pie slices
// All charts: ResponsiveContainer width="100%" height={280}
```

### Step 5 — Admin Table Pattern (used by all CRUD pages)
Every admin list page follows this exact pattern:
```jsx
// 1. RTK Query: useGetXxxQuery({ page, limit, search, status })
// 2. SearchInput (debounced 300ms) → updates query params
// 3. StatusFilter dropdown → updates query params
// 4. Ant Design <Table> with custom row className for neu styling
// 5. Columns include: data fields + Actions column
// 6. Actions: Edit button → opens AnimatePresence form Modal
//             Status toggle → PATCH mutation
//             Delete → ConfirmDialog → DELETE mutation
// 7. Pagination: server-side, controlled by page state
// 8. Loading: TableRowSkeleton (from Skeleton.jsx) while isLoading
// 9. Export CSV: build CSV string from data, create Blob, download

// Ant Design Table override:
const TABLE_SCROLL = { x: 'max-content' };
const antdTheme = {
  token: {
    colorBgContainer: '#e8edf2',
    borderRadius: 10,
    colorBorderSecondary: '#c5ccd5',
  },
};
```

### Step 6 — Course CRUD
```jsx
// CourseList.jsx — columns: Code, Title, Category, Duration, Fee, Active, Actions
// CourseForm.jsx — React Hook Form + Zod, fields from courseSchema
// Thumbnail upload: React Dropzone → preview → submit as FormData
// Toggle isActive: PATCH /api/courses/:id/toggle
// Delete: soft delete → PATCH isActive:false
```

### Step 7 — Admission Management
```jsx
// AdmissionList.jsx — columns: RegNo, Name, Course, Date, Status, Actions
// Status filter: pending | enrolled | rejected | completed
// Status update: Ant Design Select in row → PATCH /api/admissions/:id/status
// AdmissionDetail.jsx — full student info + documents (photo/idProof links)
// Add remarks field on status change
```

### Step 8 — Certificate Management
```jsx
// CertList.jsx — columns: CertNo, Student, Course, Issue Date, Valid, QR, PDF
// IssueCertModal.jsx:
//   - Select admission (typeahead from enrolled admissions)
//   - Grade input, Issue date (dayjs datepicker)
//   - On submit → POST /api/certificates → shows QR + PDF download link
// Revoke: ConfirmDialog with revokeReason input → PATCH /:id/revoke
```

### Step 9 — Blog Editor
```jsx
// BlogEditor.jsx — React Quill rich text editor
const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
};
// Thumbnail: React Dropzone with 1200x630 recommended size note
// Auto-generate slug from title (slugify)
// SEO meta fields: title, description, ogImage
// Publish toggle: POST (draft) or POST with isPublished:true
```

### Step 10 — Gallery Manager
```jsx
// GalleryManager.jsx
// React Dropzone: multiple=true, accept image/*, maxSize 2MB
// After drop: preview grid, category select per image, upload all
// POST /api/gallery for each file (or bulk endpoint)
// Masonry/grid display of existing images
// Hover: overlay with title + delete button
```

### Step 11 — Settings Panel
```jsx
// SiteSettings.jsx — grouped tabs: SEO | Contact | Social | UI
// Each setting: label + current value (input/toggle/textarea)
// PUT /api/settings/:key on change (debounced 1s)
// Announcement bar: toggle (show/hide) + text + type (info/warning/success)
// Stats: editable numbers (10580, 3259, etc.)
```

---

## Role-Based Access Matrix

| Page | superadmin | admin | editor | viewer |
|------|-----------|-------|--------|--------|
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Courses (CRUD) | ✅ | ✅ | ✅ (no delete) | 👁 read |
| Admissions | ✅ | ✅ | ❌ | ❌ |
| Certificates | ✅ | ✅ | ❌ | ❌ |
| Blogs | ✅ | ✅ | ✅ | 👁 read |
| Contacts | ✅ | ✅ | ❌ | ❌ |
| Gallery | ✅ | ✅ | ✅ | 👁 read |
| Franchise | ✅ | ✅ | ❌ | ❌ |
| Placements | ✅ | ✅ | ✅ | 👁 read |
| Testimonials | ✅ | ✅ | ❌ | ❌ |
| Careers | ✅ | ✅ | ❌ | ❌ |
| Settings | ✅ | ❌ | ❌ | ❌ |

---

## Phase 4 Component File Count Estimate

| Category | Files |
|----------|-------|
| App shell (main, App, store, authSlice) | 4 |
| API slices (same as client) | 6 |
| Layout (AdminLayout, Sidebar, SidebarItem, Topbar) | 4 |
| Route guards (ProtectedRoute) | 1 |
| Shared UI (AdminTable, StatCard, SearchInput, StatusFilter, ConfirmDialog, PageHeader) | 6 |
| Pages (Login, Dashboard, 10× CRUD pages) | 12 |
| **Total** | **~33 files** |

---

## Phase 4 Exit Verification Checklist

```
Authentication:
□ Login with wrong password → error toast
□ Login with correct password → redirected to /dashboard
□ Direct access to /dashboard without login → redirected to /login
□ Logout clears token + cookie, redirects to /login

Sidebar:
□ Collapses to 64px (icon-only) → labels animate out
□ Expands to 260px → labels fade in with 100ms delay
□ Collapse state persists in localStorage after page refresh
□ Radix Tooltip shows label on collapsed icon hover
□ Active route highlighted with bg-white/20 + right border

Dashboard:
□ Stats load from real API (not hardcoded)
□ Recharts line chart renders enrollment trend data
□ Recharts pie chart renders category breakdown
□ All 4 stat cards animate in with stagger

Course CRUD:
□ Add new course → appears in public /courses immediately
□ Edit course title → public site shows updated title
□ Toggle inactive → course disappears from public listing
□ Upload thumbnail → Cloudinary URL stored, displayed

Admission Management:
□ New admission from public site appears in admin list < 30s
□ Change status to "enrolled" → status updates on public verify page
□ Add remarks → visible in admission detail view

Certificate Workflow:
□ Issue certificate for enrolled student → certNo generated
□ QR code PNG uploaded to Cloudinary and displayed
□ PDF certificate available for download
□ Public certificate verify returns "VALID" for issued cert
□ Revoke certificate → public verify returns "REVOKED"

Blog Editor:
□ Create blog post with React Quill content → saves HTML
□ Publish toggle → post appears on public /blog
□ Thumbnail uploads to Cloudinary, displays in blog card
□ Unpublish → post disappears from public listing

Gallery:
□ Upload multiple images via React Dropzone → all appear in public gallery
□ Delete image → disappears from public gallery

Settings:
□ Update announcement_bar text + show:true → banner appears on public homepage
□ Update stats_students → StatsCounter shows updated value

RBAC:
□ Editor user cannot see Admissions nav item
□ Editor cannot call DELETE /api/courses (403 returned)
□ Viewer user sees read-only dashboard only
```

---

## Key Libraries Reference

```json
{
  "antd": "^5.x",
  "@ant-design/icons": "^5.x",
  "recharts": "^2.x",
  "react-quill": "^2.x",
  "react-dropzone": "^14.x",
  "dayjs": "^1.x",
  "@radix-ui/react-tooltip": "^1.x",
  "@radix-ui/react-alert-dialog": "^1.x"
}
```

---

## Important Implementation Notes

1. **Ant Design ConfigProvider** — Wrap entire admin app with `<ConfigProvider theme={antdTheme}>` using `#e8edf2` as the bg token so Ant Design tables/forms match neumorphic style.

2. **React Quill image uploads** — Override the image handler in Quill toolbar to upload to Cloudinary via `/api/gallery` instead of embedding base64.

3. **CSV export** — Build client-side (no server endpoint needed) using `Object.keys` + `Array.join` for headers/rows, then `Blob` + `URL.createObjectURL`.

4. **Date formatting** — Always use `dayjs` for display. Use ISO strings for API payloads.

5. **Re-auth in admin** — Same `baseQueryWithReauth` pattern as `client/src/api/baseApi.js` — copy it to `admin/src/api/baseApi.js`.

6. **Mobile admin** — Admin panel is desktop-first (`xl:` breakpoint for sidebar). Below `xl`, sidebar is always icon-only (no toggle option per INSTRUCTIONS.md Section 10.4).

---

**Say "proceed to Phase 4" to start building.**
