import React from 'react';
import { Link } from 'react-router-dom';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h2>About Task Manager</h2>
        <p>
          Task Manager is a simple React application that lets you manage your
          daily tasks. You can add tasks with different priority levels, mark
          them as complete, edit them, or delete them.
        </p>
        <h3>Tech Stack</h3>
        <ul>
          <li>⚛️ React 18 – component-based UI</li>
          <li>🔀 React Router v6 – multi-page navigation</li>
          <li>🎨 CSS Modules – scoped styling</li>
        </ul>
        <h3>Features</h3>
        <ul>
          <li>Add, edit, and delete tasks</li>
          <li>Priority levels: Low / Medium / High</li>
          <li>Filter by All / Active / Completed</li>
          <li>Persistent task count in the navbar</li>
        </ul>
        <Link to="/" className="back-link">← Back to Tasks</Link>
      </div>
    </div>
  );
}

export default AboutPage;
