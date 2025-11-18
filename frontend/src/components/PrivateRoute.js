import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // You must store this after login

  return token && role === 'admin' ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

