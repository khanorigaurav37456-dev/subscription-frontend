import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getActivityLogs } from '../services/api';
import './ActivityLogs.css';
import Loader from '../components/Loader';

function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await getActivityLogs();
      setLogs(res.data);
    } catch (err) {
      console.error('Failed to load activity logs');
    } finally {
      setLoading(false);
    }
  };

 if (loading) {
  return (
    <div>
      <Navbar />
      <Loader />
    </div>
  );
}

  return (
    <div>
      <Navbar />

      <div className="logs-container">
        <div className="logs-header">
          <h2>Activity Logs</h2>
          <p>Track login, subscription and payment activity</p>
        </div>

        <div className="logs-table">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Action</th>
                <th>Performed By</th>
                <th>Timestamp</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log, index) => (
                <tr key={log.id}>
                  <td>{index + 1}</td>
                  <td>{log.action}</td>
                  <td>{log.performedBy}</td>
                  <td>{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ActivityLogs;