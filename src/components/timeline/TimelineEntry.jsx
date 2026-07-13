import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiExternalLink } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';
import RevealOnScroll from '../common/RevealOnScroll.jsx';
import BookmarkButton from '../common/BookmarkButton.jsx';
import { fadeLeft, fadeRight } from '../../animations/variants.js';
import { useProgress } from '../../contexts/ProgressContext.jsx';

/**
 * TimelineEntry — one event in the Timeline page. `side` ('left' | 'right')
 * controls the alternating layout on large screens; on mobile everything
 * stacks to a single column with the marker on the left.
 */
export default function TimelineEntry({ event, side = 'left', isSticky = false }) {
  const [expanded, setExpanded] = useState(false);
  const { markTimelineViewed } = useProgress();
  const variant = side === 'left' ? fadeRight : fadeLeft;

  function toggleExpanded() {
    setExpanded((v) => {
      if (!v) markTimelineViewed(event.id);
      return !v;
    });
  }

  return (
    <div
      className={`relative grid gap-6 lg:grid-cols-2 lg:gap-16 ${
        side === 'right' ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* Marker */}
      <div className="absolute left-0 top-1.5 h-3 w-3 -translate-x-[calc(50%-1px)] rounded-full bg-kilimanjaro ring-4 ring-kilimanjaro/20 lg:left-1/2" />

      <RevealOnScroll
        variants={variant}
        className={`pl-8 lg:pl-0 ${side === 'left' ? 'lg:text-right lg:pr-4' : 'lg:pl-4'}`}
      >
        <div
          className={`flex items-center gap-2 ${side === 'left' ? 'lg:flex-row-reverse' : ''}`}
        >
          <p
            className={`font-mono text-caption uppercase tracking-widest text-kilimanjaro-700 ${
              isSticky ? 'sticky top-24' : ''
            }`}
          >
            {event.date}
          </p>
          <BookmarkButton
            item={{ id: event.id, type: 'timeline', title: event.title, path: '/ratiba' }}
          />
        </div>
        <h3 className="mt-1 font-display text-timeline-title font-semibold text-ink">
          {event.title}
        </h3>
        <p className="font-mono text-xs uppercase tracking-wide text-muted">
          {event.subtitle}
        </p>
        <p className="mt-2 font-body text-timeline-desc text-ink/70">
          {event.description}
        </p>

        <button
          type="button"
          onClick={toggleExpanded}
          aria-expanded={expanded}
          className={`mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-zanzibar hover:text-zanzibar-700 ${
            side === 'left' ? 'lg:flex-row-reverse' : ''
          }`}
        >
          {expanded ? 'Ficha Maelezo' : 'Ona Maelezo Zaidi'}
          <FiChevronDown
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div
                className={`mt-4 grid gap-3 sm:grid-cols-2 ${side === 'left' ? 'lg:justify-items-end' : ''}`}
              >
                <MediaPlaceholder
                  kind="image"
                  src={event.image}
                  alt={`Picha: ${event.title}`}
                  expectedPath={`/images/timeline/${event.id}.jpg`}
                  aspect="aspect-[4/3]"
                />
                <MediaPlaceholder
                  kind="video"
                  src={event.video}
                  alt={`Video: ${event.title}`}
                  expectedPath={`/videos/archive/${event.id}.mp4`}
                  aspect="aspect-[4/3]"
                />
              </div>
              {event.externalRef ? (
                <a
                  href={event.externalRef}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-union hover:underline"
                >
                  Rejea ya Nje <FiExternalLink size={12} />
                </a>
              ) : (
                <p className="mt-3 font-mono text-[11px] text-muted">
                  Rejea ya nje itaongezwa hapa baadaye.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </RevealOnScroll>

      <div aria-hidden="true" className="hidden lg:block" />
    </div>
  );
}
