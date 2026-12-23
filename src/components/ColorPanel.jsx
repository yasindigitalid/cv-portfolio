import { motion } from 'framer-motion';

const panel = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Bidang warna yang melebar dari tepi layar saat terlihat.
export default function ColorPanel({ colorClass, toneClass, className, children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative overflow-hidden py-16 lg:py-28 ${toneClass}`}
    >
      <motion.div
        aria-hidden="true"
        variants={panel}
        className={`absolute inset-0 ${colorClass}`}
      />
      <div className={`relative w-full px-5 sm:px-8 ${className}`}>{children}</div>
    </motion.div>
  );
}
