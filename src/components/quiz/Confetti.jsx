import { motion } from 'framer-motion';

const COLORS = ['#E3A83B', '#0E6E6B', '#0A2E4D', '#FAF7F0'];

/**
 * Confetti — a small celebratory burst rendered on quiz-pass. Pure CSS/
 * Framer Motion, no canvas library, so it stays lightweight and works
 * everywhere the rest of the design system does.
 */
export default function Confetti({ pieces = 40 }) {
  const items = Array.from({ length: pieces }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.4,
    duration: 2 + Math.random() * 1.2,
    color: COLORS[i % COLORS.length],
    rotate: Math.random() * 360,
  }));

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[110] overflow-hidden"
      aria-hidden="true"
    >
      {items.map((item) => (
        <motion.span
          key={item.id}
          initial={{ y: -20, x: `${item.left}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', rotate: item.rotate }}
          transition={{ duration: item.duration, delay: item.delay, ease: 'easeIn' }}
          className="absolute top-0 block h-2.5 w-1.5 rounded-sm"
          style={{ backgroundColor: item.color }}
        />
      ))}
    </div>
  );
}
