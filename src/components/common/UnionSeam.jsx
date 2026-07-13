import { colorTokens } from '../../config/theme.config.js';

/**
 * UnionSeam — MuunganoAI's signature motif.
 *
 * On 26 April 1964 two separate countries were stitched into one.
 * This component renders that idea literally: a horizontal line that
 * runs navy-to-teal (mainland-to-island) with small gold cross-stitches
 * marking the seam, and a slow marching-ants animation so the seam
 * always reads as "in progress" — union as an ongoing act, not a
 * finished artifact.
 *
 * Used as a section divider across the landing page and as the spine
 * of the timeline preview.
 */
export default function UnionSeam({
  className = '',
  animated = true,
  orientation = 'horizontal',
}) {
  if (orientation === 'vertical') {
    return (
      <svg
        className={`h-full w-6 ${className}`}
        viewBox="0 0 24 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="seamGradientV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colorTokens.union} />
            <stop offset="100%" stopColor={colorTokens.zanzibar} />
          </linearGradient>
        </defs>
        <line
          x1="12"
          y1="0"
          x2="12"
          y2="400"
          stroke="url(#seamGradientV)"
          strokeWidth="2"
          strokeDasharray="10 8"
          className={animated ? 'animate-seam' : ''}
        />
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1="4"
            y1={20 + i * 38}
            x2="20"
            y2={20 + i * 38}
            stroke={colorTokens.kilimanjaro}
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      className={`h-6 w-full ${className}`}
      viewBox="0 0 800 24"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="seamGradientH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colorTokens.union} />
          <stop offset="100%" stopColor={colorTokens.zanzibar} />
        </linearGradient>
      </defs>
      <line
        x1="0"
        y1="12"
        x2="800"
        y2="12"
        stroke="url(#seamGradientH)"
        strokeWidth="2"
        strokeDasharray="10 8"
        className={animated ? 'animate-seam' : ''}
      />
      {Array.from({ length: 20 }).map((_, i) => (
        <line
          key={i}
          x1={20 + i * 40}
          y1="4"
          x2={20 + i * 40}
          y2="20"
          stroke={colorTokens.kilimanjaro}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
