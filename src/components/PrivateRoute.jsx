/* eslint-disable react/prop-types */
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const auth = localStorage.getItem('auth') === 'true';

  // Add debugging in development
  if (import.meta.env.DEV) {
    console.log('PrivateRoute check:', {
      auth,
      path: window.location.pathname,
      localStorageAuth: localStorage.getItem('auth')
    });
  }

  return auth ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;