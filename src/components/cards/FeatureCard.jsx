import { motion } from 'framer-motion';
import { FiClock, FiImage, FiBookOpen, FiUsers } from 'react-icons/fi';

const ICONS = {
  timeline: FiClock,
  gallery: FiImage,
  learn: FiBookOpen,
  access: FiUsers,
};

export default function FeatureCard({ icon, title, titleEn, description, index = 0 }) {
  const Icon = ICONS[icon] ?? FiBookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-lg border border-ink/5 bg-surface p-7 shadow-card transition-transform duration-400 ease-signature hover:-translate-y-1"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-zanzibar/10 text-zanzibar transition-colors group-hover:bg-kilimanjaro/15 group-hover:text-kilimanjaro-700">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="font-mono text-xs uppercase tracking-wide text-muted">{titleEn}</p>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink/70">{description}</p>
    </motion.div>
  );
}
