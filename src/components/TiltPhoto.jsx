import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import SmartImage from './SmartImage.jsx';

const MAX_TILT = 7;
const spring = { stiffness: 180, damping: 18 };

// Foto miring halus mengikuti kursor. Di layar sentuh tetap diam.
export default function TiltPhoto(props) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);

  const handleMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 2 * MAX_TILT);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -2 * MAX_TILT);
  };
  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div onPointerMove={handleMove} onPointerLeave={handleLeave} className="w-fit lg:w-full">
      <motion.div style={{ rotateX, rotateY, transformPerspective: 900 }}>
        <SmartImage {...props} />
      </motion.div>
    </div>
  );
}
