import { motion } from 'framer-motion';
import { mapLocations } from '../../data/mapLocations.js';

/**
 * StylizedMap — an illustrative, intentionally abstract rendering of
 * mainland Tanzania + Zanzibar, not a precise geographic map. Keeps the
 * app dependency-free (no map-tile service, no API keys, works fully
 * offline) while staying visually consistent with the rest of the
 * design system. Pins are positioned by percentage coordinates from
 * src/data/mapLocations.js.
 */
export default function StylizedMap({ activeId, onSelect }) {
  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-union-800 shadow-raised">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mainlandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A2E4D" />
            <stop offset="100%" stopColor="#0E6E6B" />
          </linearGradient>
        </defs>
        {/* Abstract mainland shape */}
        <path
          d="M20 20 L55 15 L62 35 L58 55 L50 75 L35 82 L22 65 L15 45 Z"
          fill="url(#mainlandGrad)"
          opacity="0.9"
        />
        {/* Abstract Zanzibar island shape */}
        <ellipse cx="78" cy="45" rx="7" ry="11" fill="#0E6E6B" opacity="0.95" />
        <ellipse cx="80" cy="58" rx="3.5" ry="5" fill="#0E6E6B" opacity="0.8" />
        {/* Water texture dots */}
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={65 + ((i * 7) % 30)}
            cy={20 + ((i * 11) % 60)}
            r="0.4"
            fill="#FAF7F0"
            opacity="0.15"
          />
        ))}
      </svg>

      {mapLocations.map((loc) => (
        <button
          key={loc.id}
          type="button"
          onClick={() => onSelect(loc)}
          aria-pressed={activeId === loc.id}
          aria-label={loc.name}
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-kilimanjaro"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.25 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className={`flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-glow ${
              activeId === loc.id ? 'bg-kilimanjaro' : 'bg-zanzibar-400'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </motion.span>
        </button>
      ))}
    </div>
  );
}
