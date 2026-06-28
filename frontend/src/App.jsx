import { useEffect, useState } from 'react';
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

  return (
    <div className="task-shell min-h-screen bg-[var(--background)] text-[var(--primary)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white px-6 py-8 glass-card sm:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,76,59,0.06),rgba(255,255,255,0))]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-[rgba(255,76,59,0.2)] bg-[rgba(255,76,59,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Task Tracker
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--primary)] sm:text-5xl">
                Ship work with a clean, focused task board.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--secondary)] sm:text-base">
                Create, update, and complete tasks with instant UI updates, validation,
                and reliable server communication.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[420px]">
              <StatsPanel label="Total" value={statusCounts.total} accent="bg-[var(--accent)]" />
              <StatsPanel label="Pending" value={statusCounts.Pending} accent="bg-[rgba(17,17,17,0.35)]" />
              <StatsPanel label="In Progress" value={statusCounts['In Progress']} accent="bg-[rgba(255,76,59,0.7)]" />
              <StatsPanel label="Completed" value={statusCounts.Completed} accent="bg-[rgba(102,102,102,0.6)]" />
            </div>
          </div>
        </header>

        <main className="task-grid relative mt-6 flex-1 items-start">
          <section className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white glass-card">
            <div className="border-b border-[var(--border)] px-6 py-5 sm:px-8">
              <h2 className="text-xl font-semibold text-[var(--primary)]">
                {editingTaskId ? 'Edit Task' : 'Create Task'}
              </h2>
              <p className="mt-1 text-sm text-[var(--secondary)]">
                Keep the form short and precise. Validation runs before every save.
              </p>
            </div>

            <div className="px-6 py-6 sm:px-8">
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

          <section className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white glass-card">
            <div className="border-b border-[var(--border)] px-6 py-5 sm:px-8">
              <h2 className="text-xl font-semibold text-[var(--primary)]">Tasks</h2>
              <p className="mt-1 text-sm text-[var(--secondary)]">
                Live data from the API. Edit or delete any task without refreshing.
              </p>
            </div>

            <div className="px-6 py-6 sm:px-8">
              {isLoading ? (
                <LoadingState />
              ) : errorMessage ? (
                <ErrorState message={errorMessage} onRetry={loadTasks} />
              ) : tasks.length === 0 ? (
                <EmptyState />
              ) : (
                <TaskList
                  tasks={tasks}
                  onEdit={handleEdit}
                  onRequestDelete={setTaskToDelete}
                />
              )}
            </div>
          </section>
        </main>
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

export default App
