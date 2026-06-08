import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Megaphone } from 'lucide-react';
import { useSiteSettings } from '../../hooks/useSiteSettings';

/** Dismissible top announcement strip — text/link controlled by admin settings. */
export default function AnnouncementBar() {
  const { s } = useSiteSettings();
  const [open, setOpen] = useState(true);
  const enabled = String(s('announcement.enabled', 'true')) !== 'false';
  const text = s('announcement.text');
  if (!enabled || !open || !text) return null;

  return (
    <div className="bg-primary-600 text-white text-sm relative z-[201]">
      <div className="container-main flex items-center justify-center gap-3 py-2 pr-8 text-center">
        <Megaphone size={15} className="flex-shrink-0 hidden sm:block" />
        <Link to={s('announcement.link', '/admission')} className="font-medium hover:underline">
          {text}
        </Link>
        <button
          onClick={() => setOpen(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
