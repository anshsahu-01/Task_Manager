function LoadingState() {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent)]" />
      <p className="text-sm text-[var(--secondary)]">Loading tasks from the server...</p>
    </div>
  );
}

export default LoadingState;
