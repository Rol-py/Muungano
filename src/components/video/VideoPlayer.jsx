import { FiFileText } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';

export default function VideoPlayer({ video }) {
  if (!video) return null;

  return (
    <div>
      <MediaPlaceholder
        kind="video"
        src={video.src}
        alt={video.title}
        expectedPath={video.expectedPath}
        aspect="aspect-video"
        className="rounded-lg"
      />
      <div className="mt-5">
        <h2 className="font-display text-heading-m font-semibold text-ink">
          {video.title}
        </h2>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink/70">
          {video.description}
        </p>

        <div className="mt-5 rounded border border-dashed border-ink/15 bg-ink/[0.02] p-4">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted">
            <FiFileText size={13} /> Nakala ya Maandishi (Transcript)
          </p>
          <p className="mt-2 text-sm text-ink/50">
            {video.transcriptAvailable
              ? 'Nakala ya maandishi inapatikana chini ya video hii.'
              : 'Nakala ya maandishi itaongezwa hapa baadaye.'}
          </p>
        </div>
      </div>
    </div>
  );
}
