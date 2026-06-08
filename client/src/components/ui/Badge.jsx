/** Small status / category pill. */
export default function Badge({ children, color = 'primary', className = '' }) {
  const colors = {
    primary: 'bg-primary-50 text-primary-700',
    accent: 'bg-primary-100 text-primary-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-orange-100 text-orange-800',
    danger: 'bg-red-100 text-red-800',
    navy: 'bg-oxford text-white',
  };
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${colors[color] || colors.primary} ${className}`}>
      {children}
    </span>
  );
}
