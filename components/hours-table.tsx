import { business } from "@/lib/content";

export function HoursTable({ compact = false }: { compact?: boolean }) {
  return (
    <dl className="divide-y divide-line/70">
      {business.hours.map((row) => (
        <div key={row.day} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-sm font-medium">{row.day}</dt>
          <dd className="text-right text-sm text-cocoa">
            {row.open ? (
              <>
                {row.open} – {row.close}
                {!compact && <span className="mt-0.5 block text-[0.7rem] text-cocoa/55">{row.note}</span>}
              </>
            ) : (
              <span className="text-cocoa/60">Closed</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
