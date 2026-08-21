import { useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { getTechInfo } from '../../lib/colors';
import { tagVariant } from '../../lib/motion';

// Helper to convert hex to rgba
function hexToRgba(hex, alpha) {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  const num = parseInt(c, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function TechTag({
  name,
  customIcon,
  customColor,
  size = 'md',
  animate = false,
  className = ''
}) {
  const [isHovered, setIsHovered] = useState(false);
  const techInfo = getTechInfo(name);
  const IconComponent = customIcon || techInfo.icon;
  const color = customColor || techInfo.color;

  const bgAlpha = isHovered ? 0.16 : 0.08;
  const borderAlpha = isHovered ? 0.70 : 0.30;
  const shadowStyle = isHovered
    ? `0 0 24px ${hexToRgba(color, 0.4)}`
    : 'none';

  const sizeClasses = {
    sm: 'px-2.5 py-1 text-xs gap-1.5',
    md: 'px-3.5 py-1.5 text-xs md:text-sm gap-2',
    lg: 'px-4 py-2 text-sm gap-2.5'
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const TagWrapper = animate ? motion.div : 'div';
  const motionProps = animate ? { variants: tagVariant } : {};

  return (
    <TagWrapper
      {...motionProps}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: hexToRgba(color, bgAlpha),
        borderColor: hexToRgba(color, borderAlpha),
        boxShadow: shadowStyle,
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)'
      }}
      className={`inline-flex items-center rounded-pill border font-medium transition-all duration-200 cursor-default select-none ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      {IconComponent && (
        <span style={{ color }} className={`inline-flex items-center justify-center shrink-0 ${iconSizes[size] || iconSizes.md}`}>
          <IconComponent className="w-full h-full" />
        </span>
      )}
      <span className="text-text font-mono font-medium tracking-wide">
        {name}
      </span>
    </TagWrapper>
  );
}

TechTag.propTypes = {
  name: PropTypes.string.isRequired,
  customIcon: PropTypes.elementType,
  customColor: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  animate: PropTypes.bool,
  className: PropTypes.string
};
