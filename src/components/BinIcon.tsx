/** Jednoduchá silueta nádoby na kolieskach. */
export function BinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" aria-hidden className={className} fill="currentColor">
      <rect x="4" y="4" width="40" height="7" rx="2" />
      <rect x="18" y="0" width="12" height="5" rx="1.5" />
      <path d="M7 14h34l-3.2 33a3 3 0 0 1-3 2.7H13.2a3 3 0 0 1-3-2.7L7 14Z" />
      <circle cx="14" cy="52" r="4" />
      <circle cx="34" cy="52" r="4" />
    </svg>
  );
}
