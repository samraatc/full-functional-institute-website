import { Helmet } from 'react-helmet-async';
import { useSiteSettings } from '../../hooks/useSiteSettings';

/** Per-page SEO with admin-managed site defaults. */
export default function SEO({ title, description, image, path = '' }) {
  const { s } = useSiteSettings();
  const siteName = s('site.name', 'DCC Infotech');
  const fullTitle = title ? `${title} — ${siteName}` : s('seo.title');
  const desc = description || s('seo.description');
  const url = `https://www.dccinfotech.com${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
    </Helmet>
  );
}
