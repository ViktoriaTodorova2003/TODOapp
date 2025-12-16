import { useState } from "react";
import Sidebar from './components/Sidebar';
import { HiOutlineMenu } from 'react-icons/hi';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMyTodos, setShowMyTodos] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleMyTodosClick = () => {
    setShowMyTodos(true);
  };

  return (
    <div>
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar}
        onMyTodosClick={handleMyTodosClick}
      />
      
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
        {!sidebarOpen && (
          <button className="main-toggle-button" onClick={toggleSidebar}>
            <HiOutlineMenu size={20} />
          </button>
        )}
        <div>
          {showMyTodos ? (
            <div className="my-todos-panel">
              <h2>My Tasks</h2>
              {/* Empty panel content */}
            </div>
          ) : (
            <div>
              {/* Empty page content */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;