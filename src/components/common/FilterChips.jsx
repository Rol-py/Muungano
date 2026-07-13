/**
 * FilterChips — pill-style single-select category filter.
 * `options` is an array of { value, label }; pass { value: 'all', label: '...' }
 * as the first option for a reset/"all" state.
 */
export default function FilterChips({ options, active, onChange, className = '' }) {
  return (
    <div
      className={`flex flex-wrap gap-2 ${className}`}
      role="group"
      aria-label="Vichujio"
    >
      {options.map((opt) => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={isActive}
            className={`rounded-pill px-4 py-2 font-mono text-xs uppercase tracking-wide transition-colors duration-400 ease-signature ${
              isActive
                ? 'bg-union text-white'
                : 'bg-ink/5 text-ink/60 hover:bg-ink/10 hover:text-ink'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
