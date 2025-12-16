import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
      
      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2>Todo App</h2>
         
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li><a href="#all">All Tasks</a></li>
            <li><a href="#active">Active</a></li>
            <li><a href="#completed">Completed</a></li>
            <li><a href="#important">Important</a></li>
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <p>Tasks: 0</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;