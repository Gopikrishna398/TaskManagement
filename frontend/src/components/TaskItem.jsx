import axios from 'axios';

const TaskItem = ({ task, onEdit, token }) => {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`http://localhost:5000/api/tasks/${task._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        console.error('Error deleting task', error);
      }
    }
  };

  const handleStatusToggle = async () => {
    let newStatus = 'To Do';
    if (task.status === 'To Do') newStatus = 'In Progress';
    else if (task.status === 'In Progress') newStatus = 'Done';
    
    try {
      await axios.put(`http://localhost:5000/api/tasks/${task._id}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (error) {
      console.error('Error updating status', error);
    }
  };

  return (
    <div className={`task-item status-${task.status.replace(' ', '-').toLowerCase()}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-meta">
        <span className="task-status" onClick={handleStatusToggle} title="Click to change status">
          {task.status}
        </span>
        {task.deadline && (
          <span className="task-deadline">
            Due: {new Date(task.deadline).toLocaleDateString()}
          </span>
        )}
      </div>
      <div className="task-actions">
        <button className="btn btn-sm btn-outline" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
