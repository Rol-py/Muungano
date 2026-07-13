import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi';

/**
 * ErrorFallback — the visual shown when something breaks. Used directly
 * by ErrorBoundary (a runtime crash) and by ServerError.jsx (a routed
 * page for demonstrating/linking to the same state).
 */
export default function ErrorFallback({
  title = 'Hitilafu Imetokea',
  message = 'Samahani, kuna tatizo la kiufundi lililotokea. Timu yetu inafanya kazi kulitatua.',
  onRetry,
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-error/10 text-error">
          <FiAlertTriangle size={28} aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-heading-m font-semibold text-ink">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-pill bg-union px-6 py-3 font-body text-sm font-semibold text-white hover:bg-union-600"
            >
              <FiRefreshCw size={15} /> Jaribu Tena
            </button>
          )}
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-pill border-2 border-ink/15 px-6 py-3 font-body text-sm font-semibold text-ink hover:border-kilimanjaro"
          >
            <FiHome size={15} /> Rudi Nyumbani
          </a>
        </div>
      </div>
    </div>
  );
}
