import { Link } from 'react-router-dom';
import { FiClock } from 'react-icons/fi';
import EmptyState from '../common/EmptyState.jsx';

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'sasa hivi';
  if (mins < 60) return `dakika ${mins} zilizopita`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `saa ${hours} zilizopita`;
  const days = Math.floor(hours / 24);
  return `siku ${days} zilizopita`;
}

export default function RecentActivityList({ items }) {
  if (items.length === 0) {
    return <EmptyState icon={FiClock} message="Bado hujatembelea ukurasa wowote." />;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.path + item.viewedAt}>
          <Link
            to={item.path}
            className="flex items-center justify-between rounded-lg border border-ink/5 bg-surface px-4 py-3 text-sm shadow-soft hover:border-zanzibar"
          >
            <span className="font-medium text-ink">{item.title}</span>
            <span className="font-mono text-[11px] text-muted">
              {timeAgo(item.viewedAt)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
