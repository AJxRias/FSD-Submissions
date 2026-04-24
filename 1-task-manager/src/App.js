import React, { useState } from 'react';
import './App.css';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Buy groceries', completed: false, priority: 'medium' },
    { id: 2, text: 'Read a book', completed: true, priority: 'low' },
  ]);
  const [filter, setFilter] = useState('all');

  const addTask = (text, priority) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const remaining = tasks.filter(t => !t.completed).length;

  return (
    <div className="app-container">
      <div className="app-card">
        <h1 className="app-title">📝 Task Manager</h1>
        <p className="app-subtitle">{remaining} task{remaining !== 1 ? 's' : ''} remaining</p>
        <TaskInput onAdd={addTask} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
        {filteredTasks.length === 0 && (
          <p className="empty-message">No tasks here. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
