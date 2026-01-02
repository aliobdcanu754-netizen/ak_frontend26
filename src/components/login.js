import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Use this for redirecting after login

const Login = () => {
  // 1. State for user input
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // State for error/success messages
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });
  
  const navigate = useNavigate();

  // 2. Handle typing in the input boxes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Handle the Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      // ---------------------------------------------------------
      // 🔴 IMPORTANT: WE USE THE RENDER URL HERE (NO LOCALHOST)
      // ---------------------------------------------------------
      const response = await axios.post(
        'https://ak-trading-backend.onrender.com/api/login', 
        formData
      );

      // If successful:
      console.log("Login Success:", response.data);
      setStatus({ loading: false, error: '', success: 'Login Successful! Redirecting...' });

      // Save token (if your backend sends one)
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }

      // Redirect to Dashboard after 1 second
      setTimeout(() => {
        navigate('/dashboard'); 
      }, 1000);

    } catch (err) {
      console.error("Login Error:", err);
      // Handle the error (User not found, wrong password, etc.)
      const errorMessage = err.response && err.response.data 
        ? err.response.data.message // Message from your backend
        : 'Server not responding. Please try again.';
        
      setStatus({ loading: false, error: errorMessage, success: '' });
    }
  };

  return (
    <div className="login-container">
      <h2>Login to AK Trading</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Email Input */}
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
        </div>

        {/* Password Input */}
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={status.loading}>
          {status.loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {/* Error/Success Messages */}
      {status.error && <p style={{ color: 'red' }}>{status.error}</p>}
      {status.success && <p style={{ color: 'green' }}>{status.success}</p>}
    </div>
  );
};

export default Login;