/**
 * @param {{ title: string, subtitle?: string, action?: React.ReactNode }} props
 */
export const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 sm:mb-6 gap-2 sm:gap-4">
    <div className="min-w-0">
      <h2 className="text-lg sm:text-xl font-bold text-primary-800 font-display truncate">{title}</h2>
      {subtitle && <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{subtitle}</p>}
    </div>
    {action && <div className="flex-shrink-0">{action}</div>}
  </div>
);
