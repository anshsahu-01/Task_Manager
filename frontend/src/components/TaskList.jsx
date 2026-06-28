import TaskCard from './TaskCard';

function TaskList({ tasks, onEdit, onRequestDelete }) {
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onRequestDelete={onRequestDelete} />
      ))}
    </div>
  );
}

export default TaskList;
