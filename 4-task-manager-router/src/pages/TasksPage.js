import React, { useState } from 'react';
import './TasksPage.css';

const priorityColors = { low: '#68d391', medium: '#f6ad55', high: '#fc8181' };

function TasksPage({ tasks, onAdd, onToggle, onDelete, onEdit }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), priority);
    setText('');
  };

  const startEdit = (task) => { setEditingId(task.id); setEditText(task.text); };
  const saveEdit = (id) => { if (editText.trim()) onEdit(id, editText.trim()); setEditingId(null); };

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="tasks-page">
      <h2 className="page-title">My Tasks <span className="count">({tasks.filter(t => !t.completed).length} remaining)</span></h2>

      <form className="add-form" onSubmit={handleAdd}>
        <input className="add-input" value={text} onChange={e => setText(e.target.value)} placeholder="New task..." />
        <select className="priority-sel" value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button className="add-btn" type="submit">Add</button>
      </form>

      <div className="filter-row">
        {['all','active','completed'].map(f => (
          <button key={f} className={`f-btn ${filter===f?'active':''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="task-list">
        {filtered.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'done' : ''}`}>
            <span className="dot" style={{background: priorityColors[task.priority]}} />
            <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
            {editingId === task.id ? (
              <input className="edit-in" value={editText} onChange={e => setEditText(e.target.value)}
                onKeyDown={e => e.key==='Enter' && saveEdit(task.id)} autoFocus />
            ) : (
              <span className="task-text">{task.text}</span>
            )}
            <div className="actions">
              <button onClick={() => editingId===task.id ? saveEdit(task.id) : startEdit(task)}>
                {editingId===task.id ? '✓' : '✏️'}
              </button>
              <button onClick={() => onDelete(task.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p className="empty">No tasks here!</p>}
    </div>
  );
}

export default TasksPage;
