import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  // 1. State for user input
  const [formData, setFormData] = useState({
    username: '', // Added username (common for registration)
    email: '',
    password: ''
  });

  // State for feedback messages
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const navigate = useNavigate();

  // 2. Handle typing
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      // ---------------------------------------------------------
      // 🔴 IMPORTANT: DIRECT CONNECTION TO RENDER BACKEND
      // ---------------------------------------------------------
      const response = await axios.post(
        'https://ak-trading-backend.onrender.com/api/register', 
        formData
      );

      console.log("Registration Success:", response.data);
      setStatus({ loading: false, error: '', success: 'Account created! Redirecting to login...' });

      // Redirect to Login page after 1.5 seconds
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      console.error("Registration Error:", err);
      
      // Extract error message from backend if available
      const errorMessage = err.response && err.response.data 
        ? err.response.data.message 
        : 'Registration failed. Please try again.';

      setStatus({ loading: false, error: errorMessage, success: '' });
    }
  };

  return (
    <div className="register-container">
      <h2>Create an Account</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Username Input */}
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Choose a username"
          />
        </div>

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
            placeholder="Create a password"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={status.loading}>
          {status.loading ? 'Creating Account...' : 'Register'}
        </button>
      </form>

      {/* Messages */}
      {status.error && <p style={{ color: 'red' }}>{status.error}</p>}
      {status.success && <p style={{ color: 'green' }}>{status.success}</p>}
      
      {/* Link to Login if they already have an account */}
      <p>
        Already have an account? <span onClick={() => navigate('/login')} style={{cursor: 'pointer', color: 'blue', textDecoration: 'underline'}}>Login here</span>
      </p>
    </div>
  );
};

export default Register;