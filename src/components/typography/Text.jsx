const VARIANT_CLASSES = {
  body: 'font-body text-body text-ink/80',
  caption: 'font-mono text-caption uppercase tracking-widest text-muted',
  quote: 'font-display italic text-quote text-ink',
};

/**
 * Text — body copy, captions, and pull-quotes. Keeps prose measure
 * (max-w-prose) available via a `prose` boolean prop.
 */
export default function Text({
  as: Tag = 'p',
  variant = 'body',
  prose = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`${VARIANT_CLASSES[variant]} ${prose ? 'max-w-prose' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
