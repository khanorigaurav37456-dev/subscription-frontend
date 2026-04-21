import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getAdminDashboard, getAllUsers, getPlans, createPlan, deletePlan } from '../services/api';
import './AdminDashboard.css';
import Loader from '../components/Loader';

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPlan, setNewPlan] = useState({ name: '', price: '', durationInDays: '' });
  const [planMessage, setPlanMessage] = useState('');
  const [planError, setPlanError] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchAll = async () => {
    try {
      const [dashRes, usersRes, plansRes] = await Promise.all([
        getAdminDashboard(),
        getAllUsers(),
        getPlans()
      ]);
      setDashboard(dashRes.data);
      setUsers(usersRes.data);
      setPlans(plansRes.data);
    } catch (err) {
      console.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setCreating(true);
    setPlanMessage('');
    setPlanError('');
    try {
      await createPlan({
        name: newPlan.name,
        price: parseFloat(newPlan.price),
        durationInDays: parseInt(newPlan.durationInDays)
      });
      setPlanMessage(`Plan "${newPlan.name}" created successfully!`);
      setNewPlan({ name: '', price: '', durationInDays: '' });
      fetchAll();
    } catch (err) {
      setPlanError(err.response?.data?.error || 'Failed to create plan.');
    } finally {
      setCreating(false);
    }
  };

  const handleDeletePlan = async (planId, planName) => {
    if (!window.confirm(`Delete plan "${planName}"?`)) return;
    try {
      await deletePlan(planId);
      fetchAll();
    } catch (err) {
      alert('Failed to delete plan.');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <Navbar />
      <div className="admin-container">
        <h2 className="admin-title">Admin Dashboard</h2>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-number">{dashboard?.totalUsers || 0}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card green">
            <div className="stat-number">{dashboard?.totalPlans || 0}</div>
            <div className="stat-label">Total Plans</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-number">{dashboard?.totalSubscriptions || 0}</div>
            <div className="stat-label">Total Subscriptions</div>
          </div>
          <div className="stat-card orange">
            <div className="stat-number">₹{dashboard?.totalRevenue || 0}</div>
            <div className="stat-label">Total Revenue</div>
          </div>
        </div>

        {/* Create Plan */}
        <div className="admin-section">
          <h3>Create New Plan</h3>
          {planMessage && <div className="success-message">{planMessage}</div>}
          {planError && <div className="error-message">{planError}</div>}
          <form onSubmit={handleCreatePlan} className="plan-form">
            <input
              type="text" placeholder="Plan Name (e.g. Premium)"
              value={newPlan.name}
              onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
              required
            />
            <input
              type="number" placeholder="Price (e.g. 499)"
              value={newPlan.price}
              onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
              required
            />
            <input
              type="number" placeholder="Duration in Days (e.g. 30)"
              value={newPlan.durationInDays}
              onChange={(e) => setNewPlan({ ...newPlan, durationInDays: e.target.value })}
              required
            />
            <button type="submit" className="create-btn" disabled={creating}>
              {creating ? 'Creating...' : '+ Create Plan'}
            </button>
          </form>
        </div>

        {/* Plans List */}
        <div className="admin-section">
          <h3>All Plans</h3>
          <div className="plans-grid">
            {plans.map(plan => (
              <div key={plan.id} className="plan-item">
                <div className="plan-info">
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-meta">₹{plan.price} · {plan.durationInDays} days</div>
                </div>
                <button className="delete-btn" onClick={() => handleDeletePlan(plan.id, plan.name)}>
                  🗑 Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Users List */}
        <div className="admin-section">
          <h3>All Users ({users.length})</h3>
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role?.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;