import { useGetPublicSettingsQuery } from '../api/settingsApi';
import { COMPANY } from '../constants';

/**
 * Single source of truth for all admin-editable site content.
 * Every value is pulled from /settings/public (written by the admin panel),
 * falling back to sensible defaults so the site never renders empty.
 */
const DEFAULTS = {
  'site.name': COMPANY.name,
  'site.tagline': 'Empowering Bihar with future-ready computer education since ' + COMPANY.established,
  'site.logo': '/logo-dark.svg',
  'site.logoLight': '/logo.svg',

  'announcement.enabled': true,
  'announcement.text':
    'Admissions open for the new batch — limited seats. Apply today and start your career.',
  'announcement.link': '/admission',

  'hero.title': 'A future built on skills',
  'hero.subtitle':
    'Industry-aligned computer & vocational courses, recognised certifications and real placement support — right here in Bihar.',
  // Main full hero image (sharp, full-bleed)
  'hero.image':
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2400&q=80',
  // Second image revealed with parallax while scrolling
  'hero.scrollImage':
    'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=2400&q=80',
  'hero.scrollText': 'Learn by doing — in modern labs, with mentors who care.',
  'hero.ctaText': 'Explore courses',
  'hero.ctaLink': '/courses',

  'stats.students': COMPANY.students,
  'stats.placed': COMPANY.placed,
  'stats.courses': COMPANY.courses,
  'stats.years': String(new Date().getFullYear() - Number(COMPANY.established)),

  'about.short':
    'DCC Infotech is a leading computer training institute committed to making quality, job-oriented education accessible to every learner.',

  // Director / leadership (admin-editable)
  'director.name': 'Mr. Director',
  'director.title': 'Founder & Director',
  'director.photo': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  'director.message':
    'When we founded DCC Infotech, we set out with one belief — that quality, practical computer education should be within everyone\'s reach, regardless of where they come from. Over the years, thousands of students have walked through our doors and gone on to build meaningful careers. Our commitment remains the same: to teach real, job-ready skills, to support every learner personally, and to stand behind our students long after they graduate. Your success is our success, and we look forward to welcoming you to the DCC Infotech family.',

  'contact.phone': COMPANY.phone,
  'contact.email': COMPANY.email,
  'contact.address': COMPANY.address,
  'contact.whatsapp': COMPANY.whatsapp,
  'contact.mapEmbed': '',

  'social.facebook': 'https://facebook.com',
  'social.instagram': 'https://instagram.com',
  'social.youtube': 'https://youtube.com',
  'social.linkedin': 'https://linkedin.com',
  'social.twitter': '',

  'seo.title': `${COMPANY.name} — Computer Institute in Jehanabad, Bihar`,
  'seo.description':
    'Job-oriented computer, university and vocational courses with recognised certificates and placement support.',
};

export function useSiteSettings() {
  const { data, isLoading, isError } = useGetPublicSettingsQuery();
  const remote = data?.data || {};
  const merged = { ...DEFAULTS, ...remote };
  const s = (key, fallback = '') => merged[key] ?? DEFAULTS[key] ?? fallback;
  return { s, settings: merged, isLoading, isError };
}
