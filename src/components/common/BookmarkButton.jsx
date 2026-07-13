import { motion } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';
import { useProgress } from '../../contexts/ProgressContext.jsx';

/**
 * BookmarkButton — drop this into any card/entry that should be
 * bookmarkable. `item` shape: { id, type, title, path }. Persistence and
 * the achievement check both happen inside ProgressContext.
 */
export default function BookmarkButton({ item, className = '' }) {
  const { toggleBookmark, isBookmarked } = useProgress();
  const active = isBookmarked(item.id);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(item);
      }}
      aria-pressed={active}
      aria-label={active ? `Ondoa alama: ${item.title}` : `Weka alama: ${item.title}`}
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
        active
          ? 'bg-kilimanjaro text-union'
          : 'bg-ink/5 text-muted hover:bg-ink/10 hover:text-ink'
      } ${className}`}
    >
      <FiBookmark size={14} fill={active ? 'currentColor' : 'none'} />
    </motion.button>
  );
}
