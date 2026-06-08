export default function PageLoader() {
  return (
    <div className="fixed inset-0 bg-neu-bg flex items-center justify-center z-50">
      <div className="w-12 h-12 rounded-full shadow-neu flex items-center justify-center">
        <div className="w-6 h-6 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}
