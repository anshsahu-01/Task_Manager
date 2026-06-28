function ErrorState({ message, onRetry }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-[rgba(255,76,59,0.2)] bg-[rgba(255,76,59,0.06)] px-6 py-8 text-center">
      <h3 className="text-lg font-semibold text-[var(--primary)]">Unable to load tasks</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--secondary)]">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-2xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
      >
        Try again
      </button>
    </div>
  );
}

export default ErrorState;
