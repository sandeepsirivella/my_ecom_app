import React, { useState } from 'react';
import api from '../utils/api'; // ✅ Corrected import path

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log('Using API base URL:', api.defaults.baseURL); // ✅ Confirm Axios base URL
    console.log('Sending login request with:', { email, password });

    try {
      const res = await api.post('/auth/login', { email, password });
      console.log('Login response:', res.data); // ✅ Inspect response

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role); // ✅ Store role for admin access
      setMessage('Login successful!');
      window.location.href = '/admin'; // ✅ Redirect to admin dashboard
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message); // ✅ Inspect error
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br />
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;

