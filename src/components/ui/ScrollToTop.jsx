import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-50 group p-3 rounded-full border border-violet/40 bg-panel backdrop-blur-md shadow-[0_0_25px_rgba(124,92,255,0.25)] hover:shadow-[0_0_35px_rgba(124,92,255,0.5)] hover:border-violet hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 text-violet group-hover:text-cyan transition-colors duration-200" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
