import { AnimatePresence, motion } from 'framer-motion';
import { FiMapPin, FiX } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';
import { LOCATION_TYPE_LABELS } from '../../data/mapLocations.js';
import timelineData from '../../data/timeline.json';

export default function MapLocationPanel({ location, onClose }) {
  const relatedEvents = location
    ? timelineData.filter((e) => location.relatedEvents.includes(e.id))
    : [];

  return (
    <AnimatePresence mode="wait">
      {location ? (
        <motion.div
          key={location.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35 }}
          className="rounded-lg border border-ink/5 bg-surface p-6 shadow-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-caption uppercase tracking-widest text-zanzibar">
                <FiMapPin size={12} /> {LOCATION_TYPE_LABELS[location.type]}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                {location.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Funga taarifa"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
            >
              <FiX size={16} />
            </button>
          </div>

          <div className="mt-4">
            <MediaPlaceholder
              src={location.image}
              alt={location.name}
              expectedPath={`/images/gallery/${location.id}.jpg`}
              aspect="aspect-[16/9]"
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            {location.description}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/50">{location.notes}</p>

          {relatedEvents.length > 0 && (
            <div className="mt-5 border-t border-ink/10 pt-4">
              <p className="font-mono text-caption uppercase tracking-widest text-muted">
                Matukio Yanayohusiana
              </p>
              <ul className="mt-2 space-y-1.5">
                {relatedEvents.map((e) => (
                  <li key={e.id} className="text-sm text-ink/70">
                    <span className="font-mono text-xs text-kilimanjaro-700">
                      {e.date}
                    </span>{' '}
                    — {e.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-full min-h-[280px] items-center justify-center rounded-lg border border-dashed border-ink/15 p-6 text-center"
        >
          <p className="font-body text-sm text-muted">
            Bofya nukta yoyote kwenye ramani kuona taarifa za eneo husika.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
