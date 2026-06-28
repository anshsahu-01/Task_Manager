function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <h3 className="text-lg font-semibold text-[var(--primary)]">Unable to load tasks</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--secondary)]">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="confirm-delete-button mt-6"
      >
        Try again
      </button>
    </div>
  );
}

export default ErrorState;
