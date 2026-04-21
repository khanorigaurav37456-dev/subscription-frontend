import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getSubscriptions, getInvoices } from '../services/api';
import './UserDashboard.css';
import Loader from '../components/Loader';


function UserDashboard() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const userName = localStorage.getItem('userName') || 'User';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subRes, invRes] = await Promise.all([
          getSubscriptions(),
          getInvoices()
        ]);
        setSubscriptions(subRes.data);
        setInvoices(invRes.data);
      } catch (err) {
        console.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const activeSubscriptions = subscriptions.filter(
    s => new Date(s.endDate) >= new Date()
  );
  const expiredSubscriptions = subscriptions.filter(
    s => new Date(s.endDate) < new Date()
  );

  if (loading) return <Loader />;

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h2 className="dashboard-title">Welcome back, {userName} 👋</h2>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-number">{subscriptions.length}</div>
            <div className="stat-label">Total Subscriptions</div>
          </div>
          <div className="stat-card green">
            <div className="stat-number">{activeSubscriptions.length}</div>
            <div className="stat-label">Active Subscriptions</div>
          </div>
          <div className="stat-card red">
            <div className="stat-number">{expiredSubscriptions.length}</div>
            <div className="stat-label">Expired Subscriptions</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-number">{invoices.length}</div>
            <div className="stat-label">Total Invoices</div>
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="section">
          <h3>Active Subscriptions</h3>
          {activeSubscriptions.length === 0 ? (
            <div className="empty-state">
              No active subscriptions.
              <button onClick={() => navigate('/plans')} className="action-btn">
                Browse Plans
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {activeSubscriptions.map(sub => (
                <div key={sub.id} className="sub-card">
                  <div className="sub-plan">{sub.plan?.name || 'Plan'}</div>
                  <div className="sub-detail">
                    <span>Start:</span> {sub.startDate}
                  </div>
                  <div className="sub-detail">
                    <span>Expires:</span> {sub.endDate}
                  </div>
                  <div className="sub-badge active">Active</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="section">
          <h3>Quick Actions</h3>
          <div className="actions-row">
            <button onClick={() => navigate('/plans')} className="action-btn primary">
              📦 Browse Plans
            </button>
            <button onClick={() => navigate('/invoices')} className="action-btn secondary">
              🧾 View Invoices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;