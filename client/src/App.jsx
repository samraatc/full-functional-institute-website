import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { pageVariants } from './utils/motionVariants';
import MainLayout from './components/layout/MainLayout.jsx';
import PageSkeleton from './components/common/PageSkeleton.jsx';
import { initGA, trackPageView } from './utils/analytics.js';

// ── Lazy-load ALL pages (code-splitting) ──
const Home             = lazy(() => import('./pages/Home.jsx'));
const CourseList       = lazy(() => import('./pages/Courses/CourseList.jsx'));
const CourseDetail     = lazy(() => import('./pages/Courses/CourseDetail.jsx'));
const NewAdmission     = lazy(() => import('./pages/Admission/NewAdmission.jsx'));
const VerifyAdmission  = lazy(() => import('./pages/Admission/VerifyAdmission.jsx'));
const CertVerify       = lazy(() => import('./pages/Certificate/CertVerify.jsx'));
const Contact          = lazy(() => import('./pages/Contact.jsx'));
const BlogList         = lazy(() => import('./pages/Blog/BlogList.jsx'));
const BlogDetail       = lazy(() => import('./pages/Blog/BlogDetail.jsx'));
const AboutUs          = lazy(() => import('./pages/About/AboutUs.jsx'));
const Placement        = lazy(() => import('./pages/Placement.jsx'));
const Gallery          = lazy(() => import('./pages/Gallery.jsx'));
const FranchisePage    = lazy(() => import('./pages/Franchise.jsx'));
const CareerPage       = lazy(() => import('./pages/Career.jsx'));
const NotFound         = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  const location = useLocation();

  // Initialise GA4 once
  useEffect(() => { initGA(); }, []);

  // Track every route change
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Suspense fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route element={<MainLayout />}>
              <Route path="/"                   element={<Home />} />
              <Route path="/courses"            element={<CourseList />} />
              <Route path="/courses/:slug"      element={<CourseDetail />} />
              <Route path="/admission"          element={<NewAdmission />} />
              <Route path="/admission/verify"   element={<VerifyAdmission />} />
              <Route path="/certificate/verify" element={<CertVerify />} />
              <Route path="/blog"               element={<BlogList />} />
              <Route path="/blog/:slug"         element={<BlogDetail />} />
              <Route path="/about"              element={<AboutUs />} />
              <Route path="/contact"            element={<Contact />} />
              <Route path="/placement"          element={<Placement />} />
              <Route path="/gallery"            element={<Gallery />} />
              <Route path="/franchise"          element={<FranchisePage />} />
              <Route path="/careers"            element={<CareerPage />} />
              <Route path="*"                   element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
