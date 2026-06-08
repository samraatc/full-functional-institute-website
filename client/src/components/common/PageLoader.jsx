export default function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4" role="status" aria-live="polite">
      <div className="w-10 h-10 rounded-full border-[3px] border-primary-100 border-t-primary-600 animate-spin" />
      <span className="text-sm text-gray-500">Loading…</span>
    </div>
  );
}
