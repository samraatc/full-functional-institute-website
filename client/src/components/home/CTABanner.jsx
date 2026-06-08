import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ParallaxBlurImage from '../common/ParallaxBlurImage';

const BG = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2000&q=80';

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <ParallaxBlurImage image={BG} blur={3} speed={0.3} overlay="linear-gradient(rgba(0,33,71,0.82), rgba(0,33,71,0.82))" />
      <div className="container-main relative z-10 py-20 lg:py-28 text-center text-white">
        <h2 className="font-display text-3xl sm:text-5xl max-w-3xl mx-auto leading-tight">
          Your future in technology starts here
        </h2>
        <p className="text-white/85 mt-5 max-w-xl mx-auto text-lg">
          Join thousands of learners who began their careers with DCC Infotech. Admissions are open.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
          <Link to="/admission" className="btn-accent">Apply for admission <ArrowRight size={16} /></Link>
          <Link to="/contact" className="btn-ghost-light">Talk to us</Link>
        </div>
      </div>
    </section>
  );
}
