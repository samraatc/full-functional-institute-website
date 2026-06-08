import { forwardRef } from 'react';

/** Labelled form field, clean Oxford style. Works with react-hook-form refs. */
const Input = forwardRef(function Input(
  { label, id, error, as = 'input', className = '', children, ...rest },
  ref
) {
  const Tag = as;
  return (
    <div>
      {label && <label htmlFor={id} className="field-label">{label}</label>}
      <Tag id={id} ref={ref} className={`field ${error ? 'border-danger focus:border-danger focus:ring-danger/30' : ''} ${className}`} {...rest}>
        {children}
      </Tag>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
});
export default Input;
