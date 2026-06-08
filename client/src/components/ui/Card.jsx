/** Plain white content card with subtle border + hover lift. */
export default function Card({ children, className = '', ...rest }) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
