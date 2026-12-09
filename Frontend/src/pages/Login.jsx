import { useState } from 'react';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/hr/login/', {
        username,
        password
      });
      localStorage.setItem('user', JSON.stringify(res.data));
      window.location.href = '/';
    } catch {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-card">
      <div className="login-header">
        <div className="login-logo-badge">SD</div>
        <h2 className="login-title">SD Tech Solutions</h2>
        <p className="login-subtitle">IT Company Management System</p>
      </div>
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={handleLogin}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;