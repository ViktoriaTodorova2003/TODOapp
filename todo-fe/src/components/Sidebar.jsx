import React from 'react';
import { HiOutlineMenu } from 'react-icons/hi';
import '../Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar, onMyTodosClick }) => {
  return (
    <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <button className="sidebar-toggle-button" onClick={toggleSidebar}>
        <HiOutlineMenu size={20} />
      </button>
      
      <h1 className="sidebar-header">
        TASKLY
      </h1>
      <p className="main-menu-text">
        Main Menu
      </p>
      <button className="menu-button" onClick={onMyTodosClick}>
        My Tasks
      </button>
    </div>
  );
};

export default Sidebar;