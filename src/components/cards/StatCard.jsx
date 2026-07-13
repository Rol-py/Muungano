import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let start = null;
    let frame;

    const step = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);

  return value;
}

export default function StatCard({ value, suffix = '', label, labelEn }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const count = useCountUp(value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-lg border border-white/10 bg-white/5 p-6 text-center backdrop-blur-glass sm:text-left"
    >
      <p className="font-mono text-heading-m font-semibold text-kilimanjaro">
        {count}
        {suffix}
      </p>
      <p className="mt-2 font-body text-sm font-medium text-white">{label}</p>
      <p className="font-mono text-xs uppercase tracking-wide text-white/50">{labelEn}</p>
    </motion.div>
  );
}
