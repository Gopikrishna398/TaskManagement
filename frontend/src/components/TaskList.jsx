import TaskItem from './TaskItem';

const TaskList = ({ tasks, onEdit, token }) => {
  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks found. Create one to get started!</div>;
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task._id} task={task} onEdit={onEdit} token={token} />
      ))}
    </div>
  );
};

export default TaskList;
