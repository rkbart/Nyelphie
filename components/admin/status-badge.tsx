const styles: Record<string, string> = {
  pending: "bg-[#f3e3c6] text-[#7a5418] border-[#e0c795]",
  confirmed: "bg-[#e2e9dc] text-[#41562f] border-[#c3d2b8]",
  ready: "bg-[#dfe8ee] text-[#2f5264] border-[#bfd2de]",
  completed: "bg-[#e6e2da] text-[#51473a] border-[#d0c8bb]",
  cancelled: "bg-[#f3dcd8] text-[#7d322a] border-[#e0bab3]",
  new: "bg-[#f3e3c6] text-[#7a5418] border-[#e0c795]",
  handled: "bg-[#e2e9dc] text-[#41562f] border-[#c3d2b8]",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ${
        styles[status] ?? styles.completed
      }`}
    >
      {status}
    </span>
  );
}
