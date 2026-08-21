import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Spotlight from './Spotlight';

export default function GlassCard({
  children,
  className = '',
  spotlight = true,
  spotlightColor = 'rgba(124, 92, 255, 0.12)',
  glowOnHover = true,
  animate = false,
  variants,
  onClick
}) {
  const CardComponent = animate ? motion.div : 'div';
  const motionProps = animate ? { variants } : {};

  return (
    <CardComponent
      {...motionProps}
      onClick={onClick}
      className={`group relative rounded-card bg-panel border border-panel-brd backdrop-blur-md transition-all duration-200 hover:-translate-y-1.5 hover:border-violet/40 hover:shadow-glass ${
        glowOnHover ? 'hover:shadow-[0_0_30px_rgba(124,92,255,0.15)]' : ''
      } ${className}`}
    >
      {spotlight ? (
        <Spotlight spotlightColor={spotlightColor} className="h-full w-full rounded-card p-6 md:p-8">
          {children}
        </Spotlight>
      ) : (
        <div className="p-6 md:p-8">{children}</div>
      )}
    </CardComponent>
  );
}

GlassCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  spotlight: PropTypes.bool,
  spotlightColor: PropTypes.string,
  glowOnHover: PropTypes.bool,
  animate: PropTypes.bool,
  variants: PropTypes.object,
  onClick: PropTypes.func
};
