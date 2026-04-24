import React, { useState } from 'react';
import './TaskItem.css';

const priorityColors = {
  low: '#68d391',
  medium: '#f6ad55',
  high: '#fc8181',
};

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEdit = () => {
    if (editing) {
      if (editText.trim()) onEdit(task.id, editText.trim());
      setEditing(false);
    } else {
      setEditing(true);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span
        className="priority-dot"
        style={{ background: priorityColors[task.priority] }}
        title={task.priority + ' priority'}
      />
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      {editing ? (
        <input
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
          autoFocus
        />
      ) : (
        <span className="task-text">{task.text}</span>
      )}
      <div className="task-actions">
        <button className="edit-btn" onClick={handleEdit}>
          {editing ? '✓' : '✏️'}
        </button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </li>
  );
}

export default TaskItem;
