import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../lib/motion';

export default function SectionHeader({ eyebrow, title, highlightWord, subtitle, className = '' }) {
  // Split title to highlight the specified word if given
  let titleContent = title;
  if (highlightWord && title.includes(highlightWord)) {
    const parts = title.split(highlightWord);
    titleContent = (
      <>
        {parts[0]}
        <span className="text-gradient-brand">{highlightWord}</span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  }

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-violet/10 border border-violet/20 text-violet font-mono text-xs font-semibold tracking-widest uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet animate-pulse" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-text mb-4">
        {titleContent}
      </h2>
      {subtitle && (
        <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

SectionHeader.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  highlightWord: PropTypes.string,
  subtitle: PropTypes.string,
  className: PropTypes.string
};
