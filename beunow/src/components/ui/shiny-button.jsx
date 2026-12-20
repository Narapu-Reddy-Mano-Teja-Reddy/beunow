import { Link } from 'react-router-dom';
import '../../styles/shiny-button.css';

/**
 * ShinyButton — BEUNOW purple conic-gradient shimmer pill CTA.
 * Supports React Router `to`, external `href`, or native `<button>`.
 */
export function ShinyButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  size = 'md', // 'sm' | 'md' | 'lg'
  fullWidth = false,
  disabled = false,
  className = '',
  style,
  ...rest
}) {
  const sizeClass =
    size === 'sm' ? 'shiny-cta-sm' : size === 'lg' ? 'shiny-cta-lg' : '';
  const widthClass = fullWidth ? 'shiny-cta-full' : '';
  const classes = `shiny-cta ${sizeClass} ${widthClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} style={style} onClick={onClick} {...rest}>
        <span className="shiny-cta-inner">{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} style={style} onClick={onClick} {...rest}>
        <span className="shiny-cta-inner">{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      style={style}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      <span className="shiny-cta-inner">{children}</span>
    </button>
  );
}

export default ShinyButton;
