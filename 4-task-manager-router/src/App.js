import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TasksPage from './pages/TasksPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Router', completed: false, priority: 'high' },
    { id: 2, text: 'Build a project', completed: false, priority: 'medium' },
    { id: 3, text: 'Push to GitHub', completed: true, priority: 'low' },
  ]);

  const addTask = (text, priority) => {
    setTasks(prev => [...prev, { id: Date.now(), text, completed: false, priority }]);
  };
  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
  const editTask = (id, newText) => setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));

  return (
    <div className="app-wrapper">
      <Navbar taskCount={tasks.filter(t => !t.completed).length} />
      <div className="page-content">
        <Routes>
          <Route
            path="/"
            element={
              <TasksPage
                tasks={tasks}
                onAdd={addTask}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
