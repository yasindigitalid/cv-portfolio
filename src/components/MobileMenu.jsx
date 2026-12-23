import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

const easing = [0.22, 1, 0.36, 1];

// Panel menu yang naik dari bawah, untuk HP dan tablet.
export default function MobileMenu({ id, isOpen, sections, active, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const root = document.documentElement;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    // Halaman di belakang tidak ikut tergulir selama menu terbuka
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', onClose);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', onClose);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          aria-hidden="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
      {isOpen && (
        <motion.nav
          key="panel"
          id={id}
          aria-label={cvData.ui.mainNav}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.4, ease: easing }}
          className="tone-inverse fixed inset-x-0 bottom-0 z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto rounded-t-3xl bg-base px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 lg:hidden"
        >
          <ul className="mx-auto grid max-w-xl grid-cols-3 gap-2.5">
            {sections.map(({ id: sectionId, label, icon }) => (
              <li key={sectionId}>
                <a
                  href={`#${sectionId}`}
                  onClick={onClose}
                  aria-current={active === sectionId ? 'true' : undefined}
                  className="flex min-h-[5.5rem] flex-col items-center justify-center gap-2 rounded-xl border-2 border-transparent bg-surface aria-[current]:border-brand-bright text-sm font-medium transition-colors duration-300 hover:border-brand-bright focus-visible:outline-offset-0 active:bg-line"
                >
                  <Icon name={icon} className="h-6 w-6 text-accent" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
