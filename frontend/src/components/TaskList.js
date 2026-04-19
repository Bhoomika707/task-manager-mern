import React from 'react';
import API from '../api/axiosConfig';

const TaskList = ({ tasks, onTaskUpdate, onTaskDelete }) => {
  const handleToggle = async (task) => {
    try {
      const res = await API.put(`/tasks/${task._id}`, {
        completed: !task.completed
      });
      onTaskUpdate(res.data);
    } catch (err) {
      console.error('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      onTaskDelete(id);
    } catch (err) {
      console.error('Failed to delete task');
    }
  };

  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one to get started!</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task)}
              />
              <div className="task-text">
                <h3>{task.title}</h3>
                {task.description && <p>{task.description}</p>}
              </div>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(task._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;