import { useSyncExternalStore } from 'react';
import { useReducedMotion } from 'framer-motion';

const query = window.matchMedia('(max-width: 1023px)');
const subscribe = (callback) => {
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
};

// true di HP dan tablet: elemen cukup memudar masuk, tanpa bergeser atau
// memantul, karena gerakan itu terasa bergoyang saat layar digeser dengan jari.
export default function useCalmMotion() {
  const isSmall = useSyncExternalStore(subscribe, () => query.matches);
  return useReducedMotion() || isSmall;
}
