export function SectionHeading({
  label,
  title,
  copy,
  action,
  tone = "dark",
}: {
  label: string;
  title: React.ReactNode;
  copy?: string;
  action?: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className={`kicker ${tone === "dark" ? "text-leaf" : "text-sun"}`}>{label}</p>
        <h2 className="display-lg mt-3">{title}</h2>
        {copy && (
          <p
            className={`mt-4 max-w-xl text-[1rem] leading-relaxed ${
              tone === "dark" ? "text-cocoa" : "text-cream/70"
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
