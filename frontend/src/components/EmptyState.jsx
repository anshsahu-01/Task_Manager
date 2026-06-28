function EmptyState() {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border)] bg-[var(--background)] px-6 py-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[rgba(255,76,59,0.08)] text-2xl text-[var(--accent)]">
        ✓
      </div>
      <h3 className="mt-5 text-lg font-semibold text-[var(--primary)]">No tasks yet</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--secondary)]">
        Add your first task using the form on the left. It will appear here instantly.
      </p>
    </div>
  );
}

export default EmptyState;
