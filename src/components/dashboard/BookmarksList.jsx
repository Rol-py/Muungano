import { Link } from 'react-router-dom';
import {
  FiBookmark,
  FiClock,
  FiImage,
  FiFilm,
  FiFileText,
  FiBookOpen,
  FiX,
} from 'react-icons/fi';
import { useProgress } from '../../contexts/ProgressContext.jsx';
import EmptyState from '../common/EmptyState.jsx';

const TYPE_ICONS = {
  timeline: FiClock,
  gallery: FiImage,
  video: FiFilm,
  resource: FiFileText,
  lesson: FiBookOpen,
};

const TYPE_LABELS = {
  timeline: 'Ratiba',
  gallery: 'Picha',
  video: 'Video',
  resource: 'Rasilimali',
  lesson: 'Somo',
};

export default function BookmarksList({
  items,
  emptyMessage = 'Bado hujaweka alama yoyote.',
}) {
  const { toggleBookmark } = useProgress();

  if (items.length === 0) {
    return <EmptyState icon={FiBookmark} message={emptyMessage} />;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => {
        const Icon = TYPE_ICONS[item.type] ?? FiBookmark;
        return (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-ink/5 bg-surface p-3.5 shadow-soft"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-zanzibar/10 text-zanzibar">
              <Icon size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                to={item.path}
                className="block truncate font-body text-sm font-medium text-ink hover:text-zanzibar"
              >
                {item.title}
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-wide text-muted">
                {TYPE_LABELS[item.type] ?? item.type}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleBookmark(item)}
              aria-label={`Ondoa alama: ${item.title}`}
              className="shrink-0 text-muted hover:text-error"
            >
              <FiX size={15} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
