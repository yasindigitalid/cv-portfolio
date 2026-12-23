import { motion, useScroll } from 'framer-motion';

// Garis di bawah navbar yang memanjang sesuai posisi baca.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-brand-bright"
    />
  );
}
