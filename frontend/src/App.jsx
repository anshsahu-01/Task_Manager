import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { createTask, deleteTask, fetchTasks, updateTask } from './api/tasks';
import ConfirmDialog from './components/ConfirmDialog';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';
import LoadingState from './components/LoadingState';
import StatsPanel from './components/StatsPanel';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const initialFormState = {
  title: '',
  description: '',
  status: 'Pending',
  dueDate: '',
};

const statusOptions = ['All', 'Pending', 'In Progress', 'Completed'];
const sortOptions = [
  { value: 'recent', label: 'Most recent' },
  { value: 'dueDate', label: 'Due date' },
  { value: 'title', label: 'Title' },
];

const validateForm = (values) => {
  const errors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  } else if (title.length > 100) {
    errors.title = 'Title cannot exceed 100 characters.';
  }

  if (description.length > 1000) {
    errors.description = 'Description cannot exceed 1000 characters.';
  }

  if (values.status && !['Pending', 'In Progress', 'Completed'].includes(values.status)) {
    errors.status = 'Select a valid status.';
  }

  if (values.dueDate) {
    const parsedDate = new Date(values.dueDate);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.dueDate = 'Select a valid due date.';
    }
  }

  return errors;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [formValues, setFormValues] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('recent');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [taskToDelete, setTaskToDelete] = useState(null);

  const loadTasks = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetchTasks();
      setTasks(response.data ?? []);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to load tasks.';
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const resetForm = () => {
    setFormValues(initialFormState);
    setFormErrors({});
    setEditingTaskId(null);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));

    setFormErrors((current) => ({
      ...current,
      [name]: undefined,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm(formValues);

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    const payload = {
      title: formValues.title.trim(),
      description: formValues.description.trim(),
      status: formValues.status,
      dueDate: formValues.dueDate || null,
    };

    try {
      if (editingTaskId) {
        const response = await updateTask(editingTaskId, payload);
        setTasks((current) =>
          current.map((task) => (task.id === editingTaskId ? response.data : task))
        );
        toast.success('Task updated successfully.');
      } else {
        const response = await createTask(payload);
        setTasks((current) => [response.data, ...current]);
        toast.success('Task created successfully.');
      }

      resetForm();
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to save task.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setFormValues({
      title: task.title,
      description: task.description || '',
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
    });
    setFormErrors({});

    const formSection = document.getElementById('task-form');
    formSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = async () => {
    if (!taskToDelete) {
      return;
    }

    const taskId = taskToDelete.id;

    try {
      await deleteTask(taskId);
      setTasks((current) => current.filter((task) => task.id !== taskId));
      toast.success('Task deleted successfully.');
    } catch (error) {
      const message = error.response?.data?.message || 'Unable to delete task.';
      toast.error(message);
    } finally {
      setTaskToDelete(null);
    }
  };

  const statusCounts = tasks.reduce(
    (counts, task) => {
      counts.total += 1;
      counts[task.status] += 1;
      return counts;
    },
    { total: 0, Pending: 0, 'In Progress': 0, Completed: 0 }
  );

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks
      .filter((task) => {
        const matchesSearch =
          query.length === 0 ||
          task.title.toLowerCase().includes(query) ||
          (task.description || '').toLowerCase().includes(query);

        const matchesStatus = statusFilter === 'All' ? true : task.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((firstTask, secondTask) => {
        if (sortBy === 'title') {
          return firstTask.title.localeCompare(secondTask.title);
        }

        if (sortBy === 'dueDate') {
          const firstDue = firstTask.dueDate ? new Date(firstTask.dueDate).getTime() : Number.POSITIVE_INFINITY;
          const secondDue = secondTask.dueDate ? new Date(secondTask.dueDate).getTime() : Number.POSITIVE_INFINITY;
          return firstDue - secondDue;
        }

        return new Date(secondTask.createdAt).getTime() - new Date(firstTask.createdAt).getTime();
      });
  }, [searchQuery, sortBy, statusFilter, tasks]);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setSortBy('recent');
  };

  return (
    <div className="task-shell min-h-screen">
      <div className="app-shell mx-auto min-h-screen w-full max-w-[1440px]">
        <div className="app-grid">
          <aside className="sidebar">
            <div className="sidebar-brand">
              <div className="brand-mark">T</div>
              <div>
                <p className="brand-kicker">Workspace</p>
                <h1 className="brand-title">Task Manager</h1>
              </div>
            </div>

            <nav className="sidebar-nav" aria-label="Task categories">
              <button type="button" className={`sidebar-link ${statusFilter === 'All' ? 'is-active' : ''}`} onClick={() => setStatusFilter('All')}>
                <span>All Tasks</span>
                <strong>{statusCounts.total}</strong>
              </button>
              <button type="button" className={`sidebar-link ${statusFilter === 'Pending' ? 'is-active' : ''}`} onClick={() => setStatusFilter('Pending')}>
                <span>Pending</span>
                <strong>{statusCounts.Pending}</strong>
              </button>
              <button type="button" className={`sidebar-link ${statusFilter === 'In Progress' ? 'is-active' : ''}`} onClick={() => setStatusFilter('In Progress')}>
                <span>In Progress</span>
                <strong>{statusCounts['In Progress']}</strong>
              </button>
              <button type="button" className={`sidebar-link ${statusFilter === 'Completed' ? 'is-active' : ''}`} onClick={() => setStatusFilter('Completed')}>
                <span>Completed</span>
                <strong>{statusCounts.Completed}</strong>
              </button>
            </nav>

            <section className="sidebar-note">
              <p className="sidebar-note-label">About</p>
              <p>
                Keep work visible, track status changes, and manage each task from one simple workspace.
              </p>
            </section>

            <div className="sidebar-footer">
              <span>Reliable CRUD • React • Express • MongoDB</span>
            </div>
          </aside>

          <main className="main-area">
            <header className="page-header">
              <div>
                <div className="page-eyebrow">Task dashboard</div>
                <h2 className="page-title">All Tasks</h2>
                <p className="page-subtitle">Manage and track your tasks in one place.</p>
              </div>

              <button type="button" className="primary-action" onClick={() => document.getElementById('task-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                <span>+</span>
                Add Task
              </button>
            </header>

            <section className="stats-strip">
              <StatsPanel label="Total" value={statusCounts.total} accent="bg-[var(--accent)]" />
              <StatsPanel label="Pending" value={statusCounts.Pending} accent="bg-[rgba(17,17,17,0.35)]" />
              <StatsPanel label="In Progress" value={statusCounts['In Progress']} accent="bg-[var(--accent-soft)]" />
              <StatsPanel label="Completed" value={statusCounts.Completed} accent="bg-[rgba(102,102,102,0.6)]" />
            </section>

            <section className="toolbar-panel">
              <div className="search-field">
                <span className="search-icon">⌕</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search tasks..."
                  aria-label="Search tasks"
                />
              </div>

              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status">
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'Filter by status' : option}
                  </option>
                ))}
              </select>

              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort tasks">
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </section>

            <section id="task-form" className="panel-card form-panel">
              <div className="panel-header">
                <div>
                  <h3>{editingTaskId ? 'Edit Task' : 'Add New Task'}</h3>
                  <p>{editingTaskId ? 'Refine the current task.' : 'Create a new task with clear ownership.'}</p>
                </div>
                {editingTaskId ? (
                  <button type="button" className="text-button" onClick={resetForm}>
                    Cancel edit
                  </button>
                ) : null}
              </div>

              <div className="panel-body">
                <TaskForm
                  formValues={formValues}
                  formErrors={formErrors}
                  isSubmitting={isSubmitting}
                  isEditing={Boolean(editingTaskId)}
                  onChange={handleFieldChange}
                  onSubmit={handleSubmit}
                  onCancel={resetForm}
                />
              </div>
            </section>

            <section className="panel-card list-panel">
              <div className="panel-header">
                <div>
                  <h3>Task List</h3>
                  <p>
                    Showing {filteredTasks.length} of {tasks.length} tasks
                  </p>
                </div>
                {(searchQuery || statusFilter !== 'All' || sortBy !== 'recent') ? (
                  <button type="button" className="text-button" onClick={resetFilters}>
                    Reset filters
                  </button>
                ) : null}
              </div>

              <div className="panel-body">
                {isLoading ? (
                  <LoadingState />
                ) : errorMessage ? (
                  <ErrorState message={errorMessage} onRetry={loadTasks} />
                ) : tasks.length === 0 ? (
                  <EmptyState />
                ) : filteredTasks.length === 0 ? (
                  <EmptyState />
                ) : (
                  <TaskList tasks={filteredTasks} onEdit={handleEdit} onRequestDelete={setTaskToDelete} />
                )}
              </div>
            </section>
          </main>
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete task"
        message={taskToDelete ? `Delete \"${taskToDelete.title}\"? This action cannot be undone.` : ''}
        confirmLabel="Delete task"
        cancelLabel="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}

export default App;
