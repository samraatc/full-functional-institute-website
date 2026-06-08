import { GraduationCap, Target, Eye, Award, Quote } from 'lucide-react';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import ParallaxSection from '../../components/common/ParallaxSection';
import { useSiteSettings } from '../../hooks/useSiteSettings';

const VALUES = [
  { icon: Target, title: 'Our mission', text: 'To make quality, job-oriented computer education affordable and accessible to every learner in Bihar and beyond.' },
  { icon: Eye, title: 'Our vision', text: 'To be the most trusted skill-development institute that turns ambition into employable expertise.' },
  { icon: Award, title: 'Our promise', text: 'Practical training, recognised certification and genuine placement support — for every student.' },
];

export default function AboutUs() {
  const { s } = useSiteSettings();
  const directorMessage = s('director.message');

  return (
    <>
      <SEO title="About us" path="/about" />
      <PageHero title="About DCC Infotech" subtitle={s('site.tagline')} crumbs={[{ label: 'About' }]}
        image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80" />

      <section className="section-pad bg-white">
        <div className="container-main grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="kicker">Who we are</span>
            <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3 mb-5">Building careers, one skill at a time</h2>
            <p className="text-gray-600 leading-relaxed">{s('about.short')}</p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Since {new Date().getFullYear() - Number(s('stats.years', '0')) || '2004'}, we have trained thousands of students across
              computer, university and vocational programmes — combining hands-on labs, experienced faculty and a dedicated placement cell.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=900&q=80" alt="Students in a computer lab" className="rounded-lg shadow-lg w-full object-cover" loading="lazy" />
        </div>
      </section>

      {/* ── Director's Message ── */}
      {directorMessage && (
        <section className="section-pad bg-primary-50">
          <div className="container-main">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="kicker justify-center">Leadership</span>
              <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3">From the Director's desk</h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
              {/* Director profile */}
              <div className="lg:col-span-1 text-center lg:text-left">
                <div className="inline-block">
                  {s('director.photo') ? (
                    <img src={s('director.photo')} alt={s('director.name')}
                         className="w-44 h-44 rounded-2xl object-cover shadow-lg mx-auto" loading="lazy" />
                  ) : (
                    <div className="w-44 h-44 rounded-2xl bg-oxford text-white flex items-center justify-center text-5xl font-display mx-auto">
                      {s('director.name')?.[0]}
                    </div>
                  )}
                </div>
                <h3 className="font-display text-2xl text-oxford mt-5">{s('director.name')}</h3>
                <p className="text-primary-600 font-semibold">{s('director.title')}</p>
              </div>

              {/* Message */}
              <div className="lg:col-span-2 relative bg-white rounded-lg p-7 sm:p-10 shadow-sm border-l-4 border-primary-600">
                <Quote className="text-primary-200 mb-3" size={40} />
                <div className="text-gray-600 leading-relaxed space-y-4 text-lg">
                  {String(directorMessage).split('\n').filter(Boolean).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <p className="mt-6 font-display text-xl text-oxford">— {s('director.name')}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <ParallaxSection image="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=2000&q=80" minHeight="320px"
        overlay="linear-gradient(rgba(0,33,71,0.86), rgba(0,22,49,0.9))">
        <div className="container-main py-16 text-center text-white">
          <GraduationCap size={40} className="mx-auto mb-4 text-primary-200" />
          <p className="font-display text-2xl sm:text-3xl max-w-3xl mx-auto leading-snug">
            “Education is the most powerful tool you can use to change your future.”
          </p>
        </div>
      </ParallaxSection>

      <section className="section-pad bg-white">
        <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-primary-50 rounded-lg p-6 border-b-4 border-primary-600">
              <div className="w-12 h-12 rounded-full bg-white text-primary-700 flex items-center justify-center mb-4"><v.icon size={24} /></div>
              <h3 className="font-display text-xl text-oxford mb-2">{v.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
