import { motion } from 'framer-motion';
import { FiPlay, FiClock, FiCalendar } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';
import BookmarkButton from '../common/BookmarkButton.jsx';

export default function VideoCard({ video, onSelect, active = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className={`group overflow-hidden rounded-lg border shadow-card transition-all duration-400 ease-signature ${
        active
          ? 'border-kilimanjaro ring-2 ring-kilimanjaro/30'
          : 'border-ink/5 hover:-translate-y-1'
      } bg-surface`}
    >
      <button
        type="button"
        onClick={() => onSelect(video)}
        className="block w-full text-left focus-visible:outline-kilimanjaro"
      >
        <div className="relative">
          <MediaPlaceholder
            kind="image"
            src={null}
            alt={video.title}
            expectedPath={video.expectedPath.replace('.mp4', '-thumb.jpg')}
            aspect="aspect-video"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-union shadow-raised transition-transform duration-300 group-hover:scale-110">
              <FiPlay size={16} className="translate-x-0.5" />
            </span>
          </span>
          <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-ink/70 px-2 py-0.5 font-mono text-[11px] text-white">
            <FiClock size={10} /> {video.duration}
          </span>
        </div>
        <div className="p-4 pb-2">
          <h3 className="font-display text-sm font-semibold text-ink">{video.title}</h3>
          <p className="mt-1 line-clamp-2 text-xs text-ink/60">{video.description}</p>
        </div>
      </button>
      <div className="flex items-center justify-between px-4 pb-4">
        <p className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wide text-muted">
          <FiCalendar size={10} /> {video.date}
        </p>
        <BookmarkButton
          item={{ id: video.id, type: 'video', title: video.title, path: '/video' }}
        />
      </div>
    </motion.div>
  );
}
