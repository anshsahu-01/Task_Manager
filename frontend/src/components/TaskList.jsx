import TaskCard from './TaskCard';

function TaskList({ tasks, onEdit, onRequestDelete }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onRequestDelete={onRequestDelete} />
      ))}
    </div>
  );
}

export default TaskList;
