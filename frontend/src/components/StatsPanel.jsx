function StatsPanel({ label, value, accent }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-white p-4 text-left shadow-sm shadow-black/5">
      <div className={`h-1.5 w-14 rounded-full ${accent}`} />
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-[var(--secondary)]">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-[var(--primary)]">{value}</p>
    </div>
  );
}

export default StatsPanel;
