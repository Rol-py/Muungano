import { motion } from 'framer-motion';

/**
 * GlassCard — the frosted-glass surface used throughout the design system.
 * `tone="dark"` (default) is for use over photos/gradients (hero); `tone="light"`
 * is for use over the ivory page background.
 */
export default function GlassCard({
  tone = 'dark',
  className = '',
  children,
  animate = true,
  ...props
}) {
  const toneClass =
    tone === 'dark' ? 'glass text-white' : 'glass-light text-ink shadow-card';

  const Wrapper = animate ? motion.div : 'div';
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
      }
    : {};

  return (
    <Wrapper
      className={`rounded-lg p-6 ${toneClass} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </Wrapper>
  );
}
