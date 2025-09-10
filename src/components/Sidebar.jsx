/* eslint-disable react/prop-types */
import { NavLink } from 'react-router-dom';
import {
  FaBars, FaTimes, FaHome, FaBuilding, FaUsers,
  FaShoppingCart, FaCar, FaUserTie
} from 'react-icons/fa';

// Make sure prop names match exactly what's passed from App.jsx
const Sidebar = ({ isOpen, toggleSidebar }) => {
  // Navigation menu items
  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <FaHome /> },
    { path: '/drivers', name: 'Drivers', icon: <FaUserTie /> },
    { path: '/orders', name: 'Orders', icon: <FaShoppingCart /> },
    { path: '/vehicles', name: 'Vehicles', icon: <FaCar /> },
    { path: '/companies', name: 'Companies', icon: <FaBuilding /> },
    { path: '/users', name: 'Users', icon: <FaUsers /> },
  ];

  return (
    <>
      {/* Mobile-only floating toggle button - always visible on mobile */}
      <button className="mobile-toggle" onClick={toggleSidebar}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar - IMPORTANT: Use only sidebar-open class for mobile visibility */}
      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''} ${!isOpen ? 'sidebar-collapsed' : ''}`}>
        <div className="sidebar-header">
          {/* Only show logo when sidebar is open */}
          {isOpen && <div className="sidebar-logo">LogitX Admin</div>}

          {/* Desktop toggle button */}
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Navigation menu */}
        <div className="sidebar-menu">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => {
                // On mobile, close sidebar when a link is clicked
                if (window.innerWidth <= 768) {
                  toggleSidebar();
                }
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {/* Only display text when sidebar is open */}
              {isOpen && <span className="nav-text">{item.name}</span>}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default Sidebar;