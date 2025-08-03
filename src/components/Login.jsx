import React, { useState } from 'react';
import axios from '../api'; // or just 'axios' if not using instance
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("Logging in...");

    try {
      const res = await axios.post('/api/login', {
        email,
        password,
      });

      const { user_id, user_name } = res.data;

      localStorage.setItem("currentUser", JSON.stringify({ user_id, user_name }));
      setUser && setUser({ user_id, user_name });

      setMsg("✅ Login successful!");
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error("Login error:", err.response?.data);
      const error = err.response?.data?.message || "❌ Login failed.";
      setMsg(error);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="text-center mb-4">Login</h2>
      {msg && <div className="alert alert-info text-center">{msg}</div>}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
        <p className="mt-3 text-center">Don't have an account? <a href="/register">Register</a></p>
      </form>
    </div>
  );
};

export default Login;
