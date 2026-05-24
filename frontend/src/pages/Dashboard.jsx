import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { AuthContext } from '../context/AuthContext';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchTasks();
    
    // Setup Socket.io
    const socket = io('http://localhost:5000');
    
    socket.on(`taskCreated-${user._id}`, (newTask) => {
      setTasks((prev) => [newTask, ...prev]);
    });

    socket.on(`taskUpdated-${user._id}`, (updatedTask) => {
      setTasks((prev) => prev.map(t => t._id === updatedTask._id ? updatedTask : t));
    });

    socket.on(`taskDeleted-${user._id}`, (deletedId) => {
      setTasks((prev) => prev.filter(t => t._id !== deletedId));
    });

    return () => socket.disconnect();
  }, [user._id]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My Tasks</h1>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
          + Add New Task
        </button>
      </div>
      
      {isFormOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <TaskForm closeForm={closeForm} editingTask={editingTask} />
          </div>
        </div>
      )}

      <TaskList tasks={tasks} onEdit={handleEdit} token={user.token} />
    </div>
  );
};

export default Dashboard;
