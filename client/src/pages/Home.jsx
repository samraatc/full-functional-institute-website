import SEO from '../components/common/SEO';
import HeroSection from '../components/home/HeroSection';
import FeatureCards from '../components/home/FeatureCards';
import ScrollShowcase from '../components/home/ScrollShowcase';
import FeaturedCourses from '../components/home/FeaturedCourses';
import StatsCounter from '../components/home/StatsCounter';
import ExploreSection from '../components/home/ExploreSection';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel';
import LatestBlogs from '../components/home/LatestBlogs';
import Collaborations from '../components/home/Collaborations';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <HeroSection />
      <FeatureCards />
      <FeaturedCourses />
      <ScrollShowcase />
      <StatsCounter />
      <ExploreSection />
      <TestimonialsCarousel />
      <LatestBlogs />
      <Collaborations />
      <CTABanner />
    </>
  );
}
