import { useState } from 'react';
import { FiImage, FiFilm } from 'react-icons/fi';
import Skeleton from './Skeleton.jsx';

/**
 * MediaPlaceholder — the single component every future-media slot in the
 * app should use.
 *
 * Pass `src` once a real file exists at that path under /public (e.g.
 * "/images/gallery/mwalimu-nyerere-1964.jpg"). Until then, omit `src` and
 * this renders a tasteful placeholder that names exactly where the file
 * should go — so the layout never breaks and no internet placeholder
 * URLs are ever used. Once a real `src` is set, a shimmer skeleton shows
 * until the browser fires `onLoad`/`onLoadedData`, so real media never
 * pops in abruptly on slower connections.
 */
export default function MediaPlaceholder({
  src,
  alt = '',
  kind = 'image', // 'image' | 'video'
  expectedPath,
  aspect = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
}) {
  const [loaded, setLoaded] = useState(false);

  if (src) {
    if (kind === 'video') {
      return (
        <div className={`relative ${aspect} w-full overflow-hidden rounded ${className}`}>
          {!loaded && <Skeleton className="absolute inset-0 h-full w-full rounded" />}
          <video
            src={src}
            controls
            onLoadedData={() => setLoaded(true)}
            className={`h-full w-full rounded object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
            aria-label={alt}
          >
            <track kind="captions" />
          </video>
        </div>
      );
    }
    return (
      <div className={`relative ${aspect} w-full overflow-hidden rounded ${className}`}>
        {!loaded && <Skeleton className="absolute inset-0 h-full w-full rounded" />}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full rounded object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      </div>
    );
  }

  const Icon = kind === 'video' ? FiFilm : FiImage;

  return (
    <div
      className={`flex ${aspect} w-full flex-col items-center justify-center gap-2 rounded border border-dashed border-ink/15 bg-ink/[0.03] px-4 text-center ${className}`}
      role="img"
      aria-label={alt || 'Nafasi ya media itakayowekwa baadaye'}
    >
      <Icon size={26} className="text-muted" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
        {alt || (kind === 'video' ? 'Video itaongezwa hapa' : 'Picha itaongezwa hapa')}
      </span>
      {expectedPath && (
        <span className="font-mono text-[10px] text-muted/70">{expectedPath}</span>
      )}
    </div>
  );
}
