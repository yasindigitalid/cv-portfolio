import { motion } from 'framer-motion';

const elements = { div: motion.div, li: motion.li };

// Fade-in + slide-up satu kali saat elemen masuk layar.
export default function Reveal({ as = 'div', children, className, delay = 0 }) {
  const Element = elements[as];
  return (
    <Element
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
}
