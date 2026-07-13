const SIZE_CLASSES = {
  xl: 'font-display font-semibold text-heading-xl',
  l: 'font-display font-semibold text-heading-l',
  m: 'font-display font-medium text-heading-m',
};

/**
 * Heading — the only place heading font/size decisions should be made.
 * Usage: <Heading as="h1" size="xl">Muungano</Heading>
 */
export default function Heading({
  as: Tag = 'h2',
  size = 'l',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag className={`${SIZE_CLASSES[size]} text-balance ${className}`} {...props}>
      {children}
    </Tag>
  );
}
