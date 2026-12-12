export function SectionHeading({
  index,
  label,
  title,
  copy,
  action,
  tone = "dark",
}: {
  index?: string;
  label: string;
  title: React.ReactNode;
  copy?: string;
  action?: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p
          className={`eyebrow flex items-center gap-3 ${
            tone === "dark" ? "text-gold" : "text-gold-soft"
          }`}
        >
          {index && <span className="tabular-nums">{index}</span>}
          <span className={`h-px w-8 ${tone === "dark" ? "bg-gold/60" : "bg-gold-soft/50"}`} />
          {label}
        </p>
        <h2 className="display-lg mt-4">{title}</h2>
        {copy && (
          <p
            className={`mt-4 max-w-xl text-[0.95rem] leading-relaxed ${
              tone === "dark" ? "text-cocoa" : "text-cream/65"
            }`}
          >
            {copy}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
