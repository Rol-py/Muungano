import { FiInbox } from 'react-icons/fi';

/**
 * EmptyState — the one component every "no results" moment in the app
 * should render, so empty states look and feel consistent everywhere
 * (Gallery, Videos, Timeline, Resources, FAQ, Bookmarks, Quiz list...).
 */
export default function EmptyState({ icon: Icon = FiInbox, title, message, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-ink/15 px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/5 text-muted">
        <Icon size={22} aria-hidden="true" />
      </span>
      {title && <p className="font-display text-base font-semibold text-ink">{title}</p>}
      {message && <p className="max-w-xs text-sm text-muted">{message}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
