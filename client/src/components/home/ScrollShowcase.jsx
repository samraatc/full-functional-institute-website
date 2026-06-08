import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ParallaxSection from '../common/ParallaxSection';
import { useSiteSettings } from '../../hooks/useSiteSettings';

/**
 * Second hero image, revealed with a parallax effect as the user scrolls.
 * Image + text are admin-editable (hero.scrollImage / hero.scrollText).
 */
export default function ScrollShowcase() {
  const { s } = useSiteSettings();
  return (
    <ParallaxSection
      image={s('hero.scrollImage')}
      blur={0}
      speed={0.35}
      minHeight="520px"
      overlay="linear-gradient(100deg, rgba(0,22,49,0.78) 0%, rgba(0,33,71,0.4) 60%, rgba(0,33,71,0.15) 100%)"
    >
      <div className="container-main py-24">
        <div className="max-w-xl glass rounded-lg p-8 text-white">
          <span className="kicker text-primary-200 before:bg-primary-200">Inside DCC Infotech</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3 leading-snug">{s('hero.scrollText')}</h2>
          <Link to="/gallery" className="btn-ghost-light mt-6">See the campus <ArrowRight size={16} /></Link>
        </div>
      </div>
    </ParallaxSection>
  );
}
