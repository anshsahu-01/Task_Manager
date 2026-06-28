const statusStyles = {
  Pending: 'task-status is-pending',
  'In Progress': 'task-status is-progress',
  Completed: 'task-status is-completed',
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
    <article className="task-card">
      <div className="task-card-body">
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

        <div className="task-card-actions">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="task-action-button"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onRequestDelete(task)}
            className="task-delete-button"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
