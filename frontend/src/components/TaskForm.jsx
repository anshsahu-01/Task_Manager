const statusOptions = ['Pending', 'In Progress', 'Completed'];

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-[var(--accent)]">{message}</p>;
}

function TaskForm({
  formValues,
  formErrors,
  isSubmitting,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <div>
        <label className="mb-2 block text-sm font-medium text-[var(--primary)]" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={formValues.title}
          onChange={onChange}
          type="text"
          maxLength={100}
          placeholder="e.g. Finalize sprint review"
          className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--primary)] outline-none transition placeholder:text-[var(--secondary)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(255,76,59,0.18)]"
        />
        <FieldError message={formErrors.title} />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[var(--primary)]" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formValues.description}
          onChange={onChange}
          rows={5}
          maxLength={1000}
          placeholder="Optional details, acceptance notes, or next steps"
          className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--primary)] outline-none transition placeholder:text-[var(--secondary)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(255,76,59,0.18)]"
        />
        <FieldError message={formErrors.description} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--primary)]" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formValues.status}
            onChange={onChange}
            className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(255,76,59,0.18)]"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError message={formErrors.status} />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--primary)]" htmlFor="dueDate">
            Due Date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            value={formValues.dueDate}
            onChange={onChange}
            type="date"
            className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--primary)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(255,76,59,0.18)]"
          />
          <FieldError message={formErrors.dueDate} />
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--accent)] px-5 py-3 font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Task' : 'Create Task'}
        </button>

        {isEditing ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-white px-5 py-3 font-semibold text-[var(--primary)] transition hover:bg-[var(--background)]"
          >
            Cancel Edit
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default TaskForm;
