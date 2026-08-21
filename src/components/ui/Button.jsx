import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  icon: Icon,
  iconPosition = 'right',
  type = 'button',
  target,
  rel,
  disabled = false,
  className = ''
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs font-semibold gap-1.5',
    md: 'px-6 py-3 text-sm font-semibold gap-2',
    lg: 'px-8 py-4 text-base font-semibold gap-2.5'
  };

  let variantClasses = '';
  let inlineStyles = {};

  if (variant === 'primary') {
    variantClasses =
      'text-white shadow-[0_0_25px_rgba(124,92,255,0.4)] hover:shadow-[0_0_40px_rgba(124,92,255,0.7)] hover:-translate-y-[3px] border border-white/20';
    inlineStyles = {
      background: 'var(--grad-brand)'
    };
  } else if (variant === 'secondary') {
    variantClasses =
      'bg-panel text-text border border-panel-brd hover:border-violet/60 hover:text-cyan hover:-translate-y-[3px] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]';
  } else if (variant === 'amber') {
    variantClasses =
      'text-amber bg-amber/10 border border-amber/30 hover:bg-amber/20 hover:border-amber/60 hover:shadow-[0_0_25px_rgba(251,191,36,0.35)] hover:-translate-y-[3px]';
  } else if (variant === 'ghost') {
    variantClasses =
      'text-muted hover:text-text hover:bg-panel border border-transparent hover:border-panel-brd';
  }

  const baseClasses = `inline-flex items-center justify-center rounded-btn font-display transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${sizeClasses[size]} ${variantClasses} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        style={inlineStyles}
        className={`group ${baseClasses}`}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={inlineStyles}
      className={`group ${baseClasses}`}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'amber', 'ghost']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  href: PropTypes.string,
  onClick: PropTypes.func,
  icon: PropTypes.elementType,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  type: PropTypes.string,
  target: PropTypes.string,
  rel: PropTypes.string,
  disabled: PropTypes.bool,
  className: PropTypes.string
};
