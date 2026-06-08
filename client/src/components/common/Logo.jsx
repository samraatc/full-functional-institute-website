import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../hooks/useSiteSettings';

/**
 * Brand logo (image). Replace the files in /public (logo.svg = light for dark
 * backgrounds, logo-dark.svg = dark) or set `site.logo` / `site.logoLight`
 * from admin settings. Responsive height; falls back to the site name text
 * if the image fails to load.
 *
 * @param {{ variant?: 'light'|'dark', className?: string }} props
 */
export default function Logo({ variant = 'dark', className = '' }) {
  const { s } = useSiteSettings();
  const [failed, setFailed] = useState(false);
  const isLight = variant === 'light';
  const name = s('site.name', 'DCC Infotech');

  const src = isLight
    ? (s('site.logoLight') || s('site.logo') || '/logo.svg')
    : (s('site.logo') || '/logo-dark.svg');

  return (
    <Link to="/" aria-label={`${name} — home`} className={`inline-flex items-center ${className}`}>
      {failed ? (
        <span className={`font-display font-bold text-lg sm:text-xl tracking-tight ${isLight ? 'text-white' : 'text-oxford'}`}>
          {name}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          className="h-8 sm:h-10 lg:h-11 w-auto max-w-[150px] sm:max-w-[200px] object-contain"
        />
      )}
    </Link>
  );
}
