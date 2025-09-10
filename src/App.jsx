import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Drivers from './pages/Drivers';
import Orders from './pages/Orders';
import Vehicles from './pages/Vehicles';
import Companies from './pages/Companies';
import Login from './components/Login';
import PrivateRoute from './components/PrivateRoute';
import './styles/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// Root redirect component
const RootRedirect = () => {
  const isAuthenticated = localStorage.getItem('auth') === 'true';
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
};

function App() {
  // State to track if sidebar is open or closed
  const [isOpen, setIsOpen] = useState(true);

  // Function to toggle sidebar visibility
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Router>
      <Routes>
        {/* Public route - Login page */}
        <Route path="/login" element={<Login />} />

        {/* Redirect from root to dashboard if authenticated, otherwise to login */}
        <Route path="/" element={<RootRedirect />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Dashboard />
              </div>
            </div>
          </PrivateRoute>
        } />
        <Route path="/users" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Users />
              </div>
            </div>
          </PrivateRoute>
        } />
        <Route path="/drivers" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Drivers />
              </div>
            </div>
          </PrivateRoute>
        } />
        <Route path="/orders" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Orders />
              </div>
            </div>
          </PrivateRoute>
        } />
        <Route path="/vehicles" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Vehicles />
              </div>
            </div>
          </PrivateRoute>
        } />
        <Route path="/companies" element={
          <PrivateRoute>
            <div className="admin-layout">
              <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
              <div className={`main-content ${!isOpen ? 'main-content-expanded' : ''}`}>
                <Companies />
              </div>
            </div>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;