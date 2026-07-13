import { motion } from 'framer-motion';
import { scrollToId } from '../../utils/scrollTo.js';

export default function ScrollIndicator({ targetId = 'about-muungano' }) {
  return (
    <button
      type="button"
      onClick={() => scrollToId(targetId)}
      aria-label="Songa chini kuona zaidi / Scroll down to see more"
      className="group flex flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
    >
      <span className="font-mono text-caption uppercase tracking-widest">Sogeza</span>
      <span className="flex h-10 w-6 items-start justify-center rounded-pill border border-white/40 p-1.5">
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-kilimanjaro"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
    </button>
  );
}
