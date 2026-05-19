export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e74c3c] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white live-pulse">
      <span className="h-1.5 w-1.5 rounded-full bg-white live-dot" />
      Live
    </span>
  );
}

export function StatusBadge({ status }: { status: "LIVE" | "SCHEDULED" | "COMPLETED" }) {
  if (status === "LIVE") return <LiveBadge />;
  const styles =
    status === "SCHEDULED"
      ? "bg-[#f39c12] text-white"
      : "bg-[#34495e] text-white";
  const label = status === "SCHEDULED" ? "Upcoming" : "Completed";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${styles}`}>
      {label}
    </span>
  );
}
