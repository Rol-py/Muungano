import Heading from '../typography/Heading.jsx';
import Text from '../typography/Text.jsx';

/**
 * SectionTitle — consistent section-opening pattern: a small mono eyebrow,
 * a display heading, and an optional subtitle. `align` controls text
 * alignment for sections that need centering (e.g. Statistics, CTA).
 */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const textTone = tone === 'dark' ? 'text-white' : 'text-ink';
  const mutedTone = tone === 'dark' ? 'text-white/70' : 'text-ink/60';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 font-mono text-caption uppercase tracking-widest ${mutedTone}`}
        >
          {eyebrow}
        </p>
      )}
      <Heading size="l" className={textTone}>
        {title}
      </Heading>
      {subtitle && (
        <Text variant="body" className={`mt-4 ${mutedTone}`}>
          {subtitle}
        </Text>
      )}
    </div>
  );
}
