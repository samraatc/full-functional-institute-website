import { Link } from 'react-router-dom';

/**
 * Button. Variants: primary | accent | outline | ghost-light | red | yellow | orange | warm
 * Renders <Link> when `to` is set, <a> when `href` is set, else <button>.
 */
export default function Button({ children, variant = 'primary', to, href, className = '', ...rest }) {
  const cls = {
    primary: 'btn-primary',
    accent: 'btn-accent',
    outline: 'btn-outline',
    'ghost-light': 'btn-ghost-light',
    red: 'btn-red',
    yellow: 'btn-yellow',
    orange: 'btn-orange',
    warm: 'btn-warm',
  }[variant] || 'btn-primary';
  const finalCls = `${cls} ${className}`;
  if (to) return <Link to={to} className={finalCls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={finalCls} {...rest}>{children}</a>;
  return <button className={finalCls} {...rest}>{children}</button>;
}
