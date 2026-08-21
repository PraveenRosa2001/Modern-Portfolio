import PropTypes from 'prop-types';

export default function StatusChip({ status = 'LIVE', variant = 'live', className = '' }) {
  const getColors = () => {
    switch (variant.toLowerCase()) {
      case 'live':
        return {
          bg: 'bg-lime/10',
          border: 'border-lime/30',
          text: 'text-lime',
          dot: 'bg-lime'
        };
      case 'production':
      case 'in production':
        return {
          bg: 'bg-cyan/10',
          border: 'border-cyan/30',
          text: 'text-cyan',
          dot: 'bg-cyan'
        };
      case 'internal':
        return {
          bg: 'bg-pink/10',
          border: 'border-pink/30',
          text: 'text-pink',
          dot: 'bg-pink'
        };
      case 'client':
        return {
          bg: 'bg-violet/10',
          border: 'border-violet/30',
          text: 'text-violet',
          dot: 'bg-violet'
        };
      default:
        return {
          bg: 'bg-amber/10',
          border: 'border-amber/30',
          text: 'text-amber',
          dot: 'bg-amber'
        };
    }
  };

  const style = getColors();

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-pill border ${style.bg} ${style.border} ${style.text} font-mono text-[11px] font-semibold tracking-wider uppercase select-none ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${style.dot} opacity-75`} />
        <span className={`relative inline-flex rounded-full h-2 w-2 ${style.dot}`} />
      </span>
      <span>{status}</span>
    </div>
  );
}

StatusChip.propTypes = {
  status: PropTypes.string,
  variant: PropTypes.string,
  className: PropTypes.string
};
