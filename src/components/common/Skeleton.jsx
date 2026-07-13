/**
 * Skeleton — a single shimmering placeholder block. Compose several of
 * these to build a page- or card-specific skeleton (see PageSkeleton.jsx
 * for a full-page example).
 */
export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded bg-ink/10 ${className}`}
      role="presentation"
      aria-hidden="true"
    />
  );
}
