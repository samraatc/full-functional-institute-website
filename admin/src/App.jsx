import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from './features/authSlice';
import AdminLayout from './components/layout/AdminLayout.jsx';
import PageLoader from './components/ui/PageLoader.jsx';

// ── Lazy-load all pages ──
const Login             = lazy(() => import('./pages/Login.jsx'));
const Dashboard         = lazy(() => import('./pages/Dashboard.jsx'));
const CourseList        = lazy(() => import('./pages/Courses/CourseList.jsx'));
const AdmissionList     = lazy(() => import('./pages/Admissions/AdmissionList.jsx'));
const CertList          = lazy(() => import('./pages/Certificates/CertList.jsx'));
const BlogList          = lazy(() => import('./pages/Blogs/BlogList.jsx'));
const BlogEditor        = lazy(() => import('./pages/Blogs/BlogEditor.jsx'));
const ContactList       = lazy(() => import('./pages/Contacts/ContactList.jsx'));
const GalleryManager    = lazy(() => import('./pages/Gallery/GalleryManager.jsx'));
const FranchiseList     = lazy(() => import('./pages/Franchise/FranchiseList.jsx'));
const PlacementManager  = lazy(() => import('./pages/Placements/PlacementManager.jsx'));
const TestimonialManager= lazy(() => import('./pages/Testimonials/TestimonialManager.jsx'));
const CareerManager     = lazy(() => import('./pages/Careers/CareerManager.jsx'));
const SiteSettings      = lazy(() => import('./pages/Settings/SiteSettings.jsx'));
const CollaborationManager = lazy(() => import('./pages/Collaborations/CollaborationManager.jsx'));

// Guard: redirect to /login if not authenticated
const ProtectedRoute = ({ children }) => {
  const loggedIn = useSelector(selectIsLoggedIn);
  return loggedIn ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard"    element={<Dashboard />} />
          <Route path="/courses"      element={<CourseList />} />
          <Route path="/admissions"   element={<AdmissionList />} />
          <Route path="/certificates" element={<CertList />} />
          <Route path="/blogs"        element={<BlogList />} />
          <Route path="/blogs/new"    element={<BlogEditor />} />
          <Route path="/blogs/:id"    element={<BlogEditor />} />
          <Route path="/contacts"     element={<ContactList />} />
          <Route path="/gallery"      element={<GalleryManager />} />
          <Route path="/franchise"    element={<FranchiseList />} />
          <Route path="/placements"   element={<PlacementManager />} />
          <Route path="/testimonials" element={<TestimonialManager />} />
          <Route path="/careers"      element={<CareerManager />} />
          <Route path="/settings"     element={<SiteSettings />} />
          <Route path="/collaborations" element={<CollaborationManager />} />
          <Route path="*"             element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
