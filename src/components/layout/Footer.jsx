import { ArrowUp } from 'lucide-react';
import { socialLinks } from '../../data/socials';
import { SOCIAL_MAP } from '../../lib/colors';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-bg-elev border-t border-panel-brd pt-14 pb-12 overflow-hidden">
      {/* Subtle top hairline gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet/40 to-transparent" />

      <div className="max-w-container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left branding and copyright */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-base text-gradient-brand">
              Praveen Dilshan
            </span>
            <span className="text-muted text-xs font-mono">/</span>
            <span className="text-xs text-muted font-mono uppercase tracking-wider">
              Full-Stack Engineer
            </span>
          </div>
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Praveen Dilshan. Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>

        {/* Center: Brand-coloured social icons */}
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const info = SOCIAL_MAP[social.name] || {};
            const Icon = info.icon;
            const color = social.color || info.color || '#7C5CFF';

            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                style={{
                  '--hover-color': color
                }}
                className="w-10 h-10 rounded-btn bg-panel border border-panel-brd flex items-center justify-center text-muted transition-all duration-200 hover:-translate-y-1 hover:border-[var(--hover-color)] hover:text-[var(--hover-color)] hover:shadow-[0_0_20px_rgba(124,92,255,0.2)] focus-visible:outline-cyan"
              >
                {Icon && <Icon className="w-4 h-4" />}
              </a>
            );
          })}
        </div>

        {/* Right: Back to top button */}
        {/* <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-panel border border-panel-brd text-xs font-mono uppercase tracking-wider text-muted hover:text-text hover:border-violet/40 transition-all duration-200 focus-visible:outline-cyan"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-1 text-cyan" />
        </button> */}
      </div>
    </footer>
  );
}
