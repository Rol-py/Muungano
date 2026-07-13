import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * ScrollProgressBar — a thin fixed bar under the nav that fills as the
 * user scrolls through the page. Respects prefers-reduced-motion via the
 * global CSS rule in index.css (animation durations collapse to ~0).
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });

  return (
    <motion.div
      className="fixed inset-x-0 top-18 z-40 h-1 origin-left bg-gradient-to-r from-union via-zanzibar to-kilimanjaro"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
