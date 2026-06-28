function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-badge">✓</div>
      <h3 className="mt-5 text-lg font-semibold text-[var(--primary)]">No tasks yet</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--secondary)]">
        Add your first task using the form on the left. It will appear here instantly.
      </p>
    </div>
  );
}

export default EmptyState;
