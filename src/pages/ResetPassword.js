import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { resetPassword } from '../services/api';
import { toast } from 'react-toastify';
import './Login.css';

function ResetPassword() {
  const [password, setPassword] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await resetPassword({
        token,
        newPassword: password
      });

      toast.success('Password reset successful');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      toast.error('Invalid or expired reset link');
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

          <h2 className="login-title">Reset Password</h2>
          <p className="login-subtitle">
            Enter your new password below
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;