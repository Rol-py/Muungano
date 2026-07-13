import { motion } from 'framer-motion';
import { FiLock } from 'react-icons/fi';

export default function AchievementBadge({ achievement, unlocked }) {
  const Icon = achievement.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-center ${
        unlocked
          ? 'border-kilimanjaro/30 bg-kilimanjaro/5'
          : 'border-ink/10 bg-ink/[0.02] opacity-60'
      }`}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-full ${
          unlocked ? 'bg-kilimanjaro text-union' : 'bg-ink/10 text-muted'
        }`}
      >
        {unlocked ? <Icon size={20} /> : <FiLock size={18} />}
      </span>
      <p className="font-display text-xs font-semibold text-ink">{achievement.title}</p>
      <p className="text-[11px] leading-snug text-ink/50">{achievement.description}</p>
      {unlocked && (
        <span className="font-mono text-[10px] uppercase tracking-wide text-kilimanjaro-700">
          +{achievement.xpReward} XP
        </span>
      )}
    </motion.div>
  );
}
