import { FiSearch, FiX } from 'react-icons/fi';

/**
 * SearchBar — controlled search input shared across Gallery, Timeline,
 * Videos, Resources, and FAQ. Each page owns its own filtering logic
 * (via useSearch/useMemo over local data); this component is purely the
 * input + clear affordance, kept identical everywhere for consistency.
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Tafuta...',
  label = 'Tafuta',
  className = '',
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor="search-input" className="sr-only">
        {label}
      </label>
      <FiSearch
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        size={18}
        aria-hidden="true"
      />
      <input
        id="search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-pill border border-ink/10 bg-surface py-3 pl-11 pr-11 font-body text-sm text-ink shadow-soft placeholder:text-muted focus:border-zanzibar focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Futa utafutaji"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}
