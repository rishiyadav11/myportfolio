export function StackBadges({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies">
      {items.map((s) => (
        <li key={s} className="rounded-full bg-surface-2 px-3.5 py-1.5 text-sm leading-tight font-semibold text-ink">
          {s}
        </li>
      ))}
    </ul>
  );
}
