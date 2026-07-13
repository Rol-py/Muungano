import { motion } from 'framer-motion';
import { fadeUp } from '../../animations/variants.js';

/**
 * RevealOnScroll — generic scroll-triggered reveal wrapper.
 * Pass any variants object from src/animations/variants.js (defaults to
 * fadeUp). Keeps every page's "reveal on scroll into view" behavior
 * consistent and DRY.
 */
export default function RevealOnScroll({
  variants = fadeUp,
  as = 'div',
  delay = 0,
  once = true,
  margin = '-60px',
  className = '',
  children,
  ...props
}) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
