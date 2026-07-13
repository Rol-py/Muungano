import { AnimatePresence, motion } from 'framer-motion';
import { FiAward, FiCheckCircle, FiBell, FiX } from 'react-icons/fi';
import { useNotifications } from '../../contexts/NotificationContext.jsx';

const TONE_ICONS = {
  success: FiCheckCircle,
  achievement: FiAward,
  info: FiBell,
};

export default function NotificationStack() {
  const { notifications, dismiss } = useNotifications();

  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-4 top-24 z-[90] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:items-end"
    >
      <AnimatePresence>
        {notifications.map((n) => {
          const Icon = TONE_ICONS[n.tone] ?? FiBell;
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border border-ink/5 bg-surface p-4 shadow-raised"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-kilimanjaro/15 text-kilimanjaro-700">
                <Icon size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold text-ink">{n.title}</p>
                {n.body && <p className="mt-0.5 text-xs text-ink/60">{n.body}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(n.id)}
                aria-label="Funga arifa"
                className="shrink-0 text-muted hover:text-ink"
              >
                <FiX size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
