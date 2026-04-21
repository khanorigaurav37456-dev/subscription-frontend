import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to={role === 'ADMIN' ? '/admin' : '/dashboard'}>
          💳 SubBilling
        </Link>
      </div>
      <div className="navbar-links">
        {role === 'USER' && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/plans">Plans</Link>
            <Link to="/invoices">Invoices</Link>
            <Link to="/payments">Payments</Link>

  
          </>
        )}
        {role === 'ADMIN' && (
  <>
    <Link to="/admin">Admin Panel</Link>
    <Link to="/activity-logs">Logs</Link>
  </>
)}
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;