const statusStyles = {
  Pending: 'border-[var(--border)] bg-[var(--background)] text-[var(--secondary)]',
  'In Progress': 'border-[rgba(255,76,59,0.25)] bg-[rgba(255,76,59,0.08)] text-[var(--accent)]',
  Completed: 'border-[var(--border)] bg-[rgba(17,17,17,0.03)] text-[var(--primary)]',
};

const formatDate = (value) => {
  if (!value) {
    return 'No due date';
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'No due date';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsedDate);
};

function TaskCard({ task, onEdit, onRequestDelete }) {
  return (
    <article className="rounded-3xl border border-[var(--border)] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[rgba(255,76,59,0.3)] hover:shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-[var(--primary)]">{task.title}</h3>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[task.status]}`}>
              {task.status}
            </span>
          </div>

          <p className="max-w-2xl text-sm leading-6 text-[var(--secondary)]">
            {task.description || 'No description provided.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--secondary)]">
            <span>Due: {formatDate(task.dueDate)}</span>
            <span>Created: {formatDate(task.createdAt)}</span>
          </div>
        </div>

        <div className="flex gap-2 sm:flex-col">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-2xl border border-[var(--border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--background)]"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onRequestDelete(task)}
            className="rounded-2xl border border-[rgba(255,76,59,0.25)] bg-[rgba(255,76,59,0.08)] px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(255,76,59,0.14)]"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
