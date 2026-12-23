import { motion } from 'framer-motion';

const sweep = (delay) => ({
  hidden: { x: '-101%' },
  visible: {
    x: ['-101%', '0%', '101%'],
    transition: { duration: 0.9, delay, times: [0, 0.5, 1], ease: 'easeInOut' },
  },
});

const text = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01, delay: 0.5 } },
};

// Judul terbuka oleh sapuan dua warna utama saat masuk layar.
export default function SectionHeading({ id, className = '', children }) {
  return (
    <motion.h2
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className={`relative w-fit overflow-hidden pb-1 font-extrabold leading-tight tracking-tight ${className}`}
    >
      <motion.span variants={text} className="block">
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        variants={sweep(0)}
        className="absolute inset-0 bg-brand-bright print:hidden"
      />
      <motion.span
        aria-hidden="true"
        variants={sweep(0.1)}
        className="absolute inset-0 bg-brand print:hidden"
      />
    </motion.h2>
  );
}
