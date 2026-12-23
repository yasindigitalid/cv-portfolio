import { motion } from 'framer-motion';
import useCalmMotion from '../hooks/useCalmMotion.js';

const elements = { div: motion.div, li: motion.li };

// Muncul satu kali saat masuk layar; di desktop sambil naik sedikit.
export default function Reveal({ as = 'div', children, className, delay = 0 }) {
  const Element = elements[as];
  const calm = useCalmMotion();
  return (
    <Element
      className={className}
      initial={{ opacity: 0, y: calm ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
}
