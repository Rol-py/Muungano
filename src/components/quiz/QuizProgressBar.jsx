import { motion } from 'framer-motion';

export default function QuizProgressBar({ current, total }) {
  const percent = Math.round((current / total) * 100);

  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-muted">
        <span>
          Swali {current} kati ya {total}
        </span>
        <span>{percent}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-pill bg-ink/10">
        <motion.div
          className="h-full rounded-pill bg-gradient-to-r from-zanzibar to-kilimanjaro"
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
