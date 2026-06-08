import { Outlet } from 'react-router-dom';
import AnnouncementBar from '../common/AnnouncementBar';
import ScrollToTop from '../common/ScrollToTop';
import ErrorBoundary from '../common/ErrorBoundary';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import WhatsAppCTA from './WhatsAppCTA';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to main content</a>
      <AnnouncementBar />
      <Header />
      <ScrollToTop />
      <main id="main-content" className="flex-1">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppCTA />
    </div>
  );
}
