import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-kilimanjaro text-union hover:bg-kilimanjaro-400 shadow-soft hover:shadow-glow',
  secondary: 'bg-union text-white hover:bg-union-600',
  outline: 'bg-transparent border-2 border-current text-white hover:bg-white/10',
};

const SIZE_CLASSES = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

/**
 * Button — single source of truth for button styling.
 * Renders a <Link> when `to` is provided, an <a> when `href` is provided,
 * otherwise a <button>. `animated` adds a subtle press/hover motion.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  animated = true,
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-pill font-body font-semibold tracking-tight transition-all duration-400 ease-signature focus-visible:outline-kilimanjaro disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const motionProps = animated
    ? { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }
    : {};

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
