/**
 * Content wrapper kept for compatibility with existing pages.
 * Deliberately renders immediately visible content — no scroll-triggered
 * opacity animations or delayed reveals.
 */
export function Reveal({ children, className = '', as: Tag = 'div' }) {
  return <Tag className={className}>{children}</Tag>;
}
