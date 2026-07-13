/**
 * Smoothly scrolls to an element by id, accounting for the sticky nav's
 * height so headings aren't hidden behind it.
 */
export function scrollToId(id, offset = 88) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
