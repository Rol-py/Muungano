export default function IconCard({ icon: Icon, label, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center gap-3 rounded-lg border border-dashed border-ink/15 px-6 py-8 text-center opacity-70 transition-opacity hover:opacity-100 ${className}`}
    >
      {Icon && <Icon size={28} className="text-muted" aria-hidden="true" />}
      <span className="font-mono text-xs uppercase tracking-widest text-muted">
        {label}
      </span>
    </div>
  );
}
