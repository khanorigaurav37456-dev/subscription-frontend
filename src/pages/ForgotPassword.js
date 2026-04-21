import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { forgotPassword } from '../services/api';
import { toast } from 'react-toastify';
import './Login.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await forgotPassword({ email });
      toast.success('Reset password email sent successfully');
      setEmail('');
    } catch (err) {
      toast.error('Failed to send reset email');
    }
  };

  return (
  <div>
    <Navbar />

    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          💳 <span>SubBilling</span>
        </div>

        <h2 className="login-title">Forgot Password</h2>
        <p className="login-subtitle">
          Enter your registered email to receive reset link
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Send Reset Link
          </button>
        </form>

        <p className="register-link">
          Remember password? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  </div>
);
}

export default ForgotPassword;