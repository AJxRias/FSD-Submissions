import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({ taskCount }) {
  return (
    <nav className="navbar">
      <span className="navbar-brand">📝 Task Manager</span>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          Tasks {taskCount > 0 && <span className="badge">{taskCount}</span>}
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
