import { motion } from 'framer-motion';
import { FiZoomIn } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';
import BookmarkButton from '../common/BookmarkButton.jsx';

export default function GalleryCard({ item, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="group relative mb-4 w-full break-inside-avoid overflow-hidden rounded-lg"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="block w-full text-left focus-visible:outline-kilimanjaro"
      >
        <MediaPlaceholder
          src={item.src}
          alt={item.title}
          expectedPath={item.expectedPath}
          aspect="aspect-[4/3]"
          imgClassName="transition-transform duration-600 ease-signature group-hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0 p-4 opacity-0 transition-opacity duration-400 ease-signature group-hover:opacity-100">
          <p className="font-display text-sm font-semibold text-white">{item.title}</p>
          <p className="mt-0.5 line-clamp-1 text-xs text-white/70">{item.description}</p>
        </div>
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-glass transition-opacity duration-300 group-hover:opacity-100">
          <FiZoomIn size={15} />
        </span>
      </button>
      <BookmarkButton
        item={{ id: item.id, type: 'gallery', title: item.title, path: '/picha' }}
        className="absolute left-3 top-3 bg-white/15 text-white opacity-0 backdrop-blur-glass transition-opacity duration-300 hover:!bg-white/25 group-hover:opacity-100"
      />
    </motion.div>
  );
}
