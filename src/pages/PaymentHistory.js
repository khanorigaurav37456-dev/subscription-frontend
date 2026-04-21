import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getPaymentHistory, exportPayments } from '../services/api';
import './PaymentHistory.css';
import Loader from '../components/Loader';

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await getPaymentHistory();
      setPayments(res.data);
    } catch (err) {
      console.error('Failed to load payment history');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const res = await exportPayments();

      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'payments.csv';
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export CSV');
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

      <div className="payment-container">
        <div className="payment-header">
          <div>
            <h2>Payment History</h2>
            <p>View all your successful payments</p>
          </div>

          <button className="export-btn" onClick={handleExport}>
            Export CSV
          </button>
        </div>

        <div className="payment-table">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Order ID</th>
                <th>Payment ID</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment.id}>
                  <td>{index + 1}</td>
                  <td>{payment.razorpayOrderId}</td>
                  <td>{payment.razorpayPaymentId}</td>
                  <td>₹{payment.amount}</td>
                  <td>
                    <span className={`status ${payment.status.toLowerCase()}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>
                    {new Date(payment.paymentDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PaymentHistory;