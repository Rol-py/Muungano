import { FiDownload, FiBookmark, FiFileText } from 'react-icons/fi';
import RevealOnScroll from '../common/RevealOnScroll.jsx';
import { useProgress } from '../../contexts/ProgressContext.jsx';

export default function ResourceCard({ resource, index = 0 }) {
  const { toggleBookmark, isBookmarked, markResourceRead } = useProgress();
  const bookmarked = isBookmarked(resource.id);

  return (
    <RevealOnScroll
      delay={index * 0.05}
      onClick={() => markResourceRead(resource.id)}
      className="flex cursor-pointer items-start gap-4 rounded-lg border border-ink/5 bg-surface p-5 shadow-card"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-union/10 text-union">
        <FiFileText size={18} aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          {resource.type}
        </p>
        <h3 className="mt-0.5 font-display text-sm font-semibold text-ink">
          {resource.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-ink/60">{resource.description}</p>
        <div className="mt-3 flex items-center gap-4">
          <button
            type="button"
            disabled={!resource.file}
            title={resource.file ? 'Pakua' : `Faili itaongezwa: ${resource.expectedPath}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-zanzibar disabled:cursor-not-allowed disabled:text-muted"
          >
            <FiDownload size={13} /> Pakua
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark({
                id: resource.id,
                type: 'resource',
                title: resource.title,
                path: '/rasilimali',
              });
            }}
            aria-pressed={bookmarked}
            aria-label={
              bookmarked
                ? `Ondoa alama: ${resource.title}`
                : `Weka alama: ${resource.title}`
            }
            className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide ${
              bookmarked
                ? 'text-kilimanjaro-700'
                : 'text-muted hover:text-kilimanjaro-700'
            }`}
          >
            <FiBookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} />
            {bookmarked ? 'Imewekwa Alama' : 'Weka Alama'}
          </button>
        </div>
      </div>
    </RevealOnScroll>
  );
}
