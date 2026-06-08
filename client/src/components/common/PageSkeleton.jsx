import { Skeleton, CardSkeleton } from '../ui/Skeleton';

/**
 * Generic full-page skeleton used as the lazy-route Suspense fallback.
 * Mimics a page hero band + a grid of content cards.
 */
export default function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page" aria-live="polite">
      {/* Hero band */}
      <div className="bg-oxford">
        <div className="container-main py-16 lg:py-24 space-y-4">
          <Skeleton className="h-3.5 w-28 !bg-white/20" />
          <Skeleton className="h-9 sm:h-12 w-3/4 max-w-2xl !bg-white/20" />
          <Skeleton className="h-4 w-full max-w-xl !bg-white/10" />
        </div>
      </div>
      {/* Content */}
      <div className="container-main section-pad">
        <Skeleton className="h-7 w-56 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

/** Skeleton for single-record detail pages (course / blog). */
export function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <div className="bg-oxford">
        <div className="container-main py-16 lg:py-24 space-y-4">
          <Skeleton className="h-3.5 w-40 !bg-white/20" />
          <Skeleton className="h-10 w-2/3 max-w-2xl !bg-white/20" />
          <Skeleton className="h-4 w-48 !bg-white/10" />
        </div>
      </div>
      <div className="container-main section-pad grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-6 w-1/3" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className={`h-4 ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`} />
          ))}
          <Skeleton className="h-48 w-full mt-4" />
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
