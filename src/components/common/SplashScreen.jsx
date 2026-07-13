import { motion } from 'framer-motion';
import UnionSeam from './UnionSeam.jsx';
import { siteConfig } from '../../config/site.config.js';

/**
 * SplashScreen — shown for a brief moment on first load (see App.jsx),
 * giving the app an intentional, premium "arrival" instead of an abrupt
 * pop-in. Purely decorative; safe to skip entirely on repeat visits if
 * desired (App.jsx currently always shows it briefly on load).
 */
export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-union-800"
      role="status"
      aria-label="Inapakia MuunganoAI"
    >
      <motion.span
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-kilimanjaro font-display text-3xl font-bold text-union shadow-glow"
      >
        M
      </motion.span>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-5 font-display text-lg font-semibold text-white"
      >
        {siteConfig.name}
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-4 w-40"
      >
        <UnionSeam />
      </motion.div>
    </motion.div>
  );
}
