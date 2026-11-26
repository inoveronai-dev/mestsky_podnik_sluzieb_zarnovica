import { yard } from "@/lib/site";

/** Otváracie hodiny zberného dvora ako cestovný poriadok, na tmavom pozadí. */
export function YardTimetable({ className = "" }: { className?: string }) {
  return (
    <dl className={`min-w-0 ${className}`}>
      {yard.hours.map((row) => (
        <div key={row.day} className="flex items-baseline justify-between gap-6 border-b border-dashed border-white/25 py-4 first:pt-0">
          <dt className="text-lg font-bold text-white/85">{row.day}</dt>
          <dd className="display tabular whitespace-nowrap text-[2rem] font-extrabold text-gold sm:text-4xl xl:text-5xl">{row.hours}</dd>
        </div>
      ))}
      <p className="pt-3 text-sm text-white/60">Ostatné dni je zberný dvor zatvorený.</p>
    </dl>
  );
}
