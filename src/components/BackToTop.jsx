import { AnimatePresence, motion } from 'framer-motion';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

export default function BackToTop({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#top"
          aria-label={cvData.ui.backToTop}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-bright ring-2 ring-brand-bright transition-colors duration-300 hover:bg-brand-bright hover:text-brand print:hidden"
        >
          <Icon name="up" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
