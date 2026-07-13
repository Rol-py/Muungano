import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';
import RevealOnScroll from '../common/RevealOnScroll.jsx';

export default function InstitutionCard({ institution, index = 0 }) {
  const [open, setOpen] = useState(false);

  return (
    <RevealOnScroll
      delay={index * 0.06}
      className="overflow-hidden rounded-lg border border-ink/5 bg-surface shadow-card"
    >
      <div className="grid gap-5 p-6 sm:grid-cols-[140px_1fr] sm:items-start">
        <MediaPlaceholder
          src={institution.image}
          alt={institution.name}
          expectedPath={institution.expectedPath}
          aspect="aspect-square"
        />
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">
            {institution.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            {institution.description}
          </p>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-zanzibar hover:text-zanzibar-700"
          >
            {open ? 'Ficha Majukumu' : 'Ona Majukumu'}
            <FiChevronDown
              className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-3 space-y-1.5 overflow-hidden"
              >
                {institution.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-ink/70">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kilimanjaro" />
                    {r}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </RevealOnScroll>
  );
}
