import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navLinks } from '../../data/socials';
import { useActiveSection } from '../../hooks/useActiveSection';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(navLinks.map((l) => l.id), 120);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg/80 backdrop-blur-xl border-b border-panel-brd shadow-[0_4px_30px_rgba(0,0,0,0.15)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-container mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* PD Gradient Monogram */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, 'hero')}
          className="group relative flex items-center gap-2 focus-visible:outline-cyan"
          aria-label="Praveen Dilshan Home"
        >
          {/* <div className="w-10 h-10 rounded-xl bg-panel border border-panel-brd flex items-center justify-center relative overflow-hidden group-hover:border-violet/50 transition-colors">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet/20 to-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="font-display font-extrabold text-lg text-gradient-brand">
              PD
            </span>
          </div> */}
          <span className="hidden sm:inline-block font-display font-bold text-xl tracking-wide text-text group-hover:text-cyan transition-colors">
            Praveen<span className="text-violet">.</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-pill bg-panel/70 border border-panel-brd backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`relative px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-colors duration-200 rounded-pill focus-visible:outline-cyan ${
  isActive ? 'text-white' : 'text-muted hover:text-text'
}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-pill shadow-[0_0_20px_rgba(124,92,255,0.5)]"
                    style={{ background: 'var(--grad-brand)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 text-white flex items-center gap-1.5 text-bold">
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className="text-[10px] opacity-85 text-cyan font-mono"
                    >
                      {link.number}.
                    </motion.span>
                  )}
                  <span>{link.name}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + Resume Button */}
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-btn text-xs font-display font-semibold text-white shadow-[0_0_20px_rgba(124,92,255,0.35)] hover:shadow-[0_0_30px_rgba(124,92,255,0.6)] hover:-translate-y-[2px] transition-all duration-200 border border-white/20"
            style={{ background: 'var(--grad-brand)' }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-btn bg-panel border border-panel-brd text-text hover:border-violet/40 transition-colors focus-visible:outline-cyan"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[65px] bg-bg/95 backdrop-blur-2xl z-30 lg:hidden flex flex-col justify-between p-6 border-t border-panel-brd"
          >
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + 0.1 }}
                    className={`flex items-center justify-between p-3.5 rounded-btn text-base font-display font-medium transition-colors ${
                      isActive
                        ? 'bg-violet/10 border border-violet/30 text-cyan'
                        : 'text-text hover:bg-panel'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {isActive && (
                        <span className="font-mono text-xs text-cyan font-semibold">
                          {link.number}.
                        </span>
                      )}
                      <span>{link.name}</span>
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_#22D3EE]" />
                    )}
                  </motion.a>
                );
              })}
            </div>

            <div className="pt-6 border-t border-panel-brd flex flex-col gap-3 pb-8">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-btn text-sm font-display font-semibold text-white shadow-glow-violet"
                style={{ background: 'var(--grad-brand)' }}
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

Navbar.propTypes = {
  theme: PropTypes.string.isRequired,
  toggleTheme: PropTypes.func.isRequired
};
