import { useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

/**
 * AccordionItem — single expandable Q/A or details panel.
 * Fully keyboard accessible: the header is a real <button> with
 * aria-expanded/aria-controls wired to the panel's id.
 */
export default function AccordionItem({ question, answer, isOpen, onToggle }) {
  const panelId = useId();

  return (
    <div className="border-b border-ink/10">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-ink transition-colors hover:text-zanzibar"
        >
          <span>{question}</span>
          <FiChevronDown
            className={`shrink-0 transition-transform duration-400 ease-signature ${
              isOpen ? 'rotate-180 text-kilimanjaro-700' : 'text-muted'
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 font-body text-sm leading-relaxed text-ink/70">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
