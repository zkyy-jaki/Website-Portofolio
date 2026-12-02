import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressRail() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none origin-left bg-gradient-to-r from-cool via-accent to-accent-hover"
    />
  );
}
