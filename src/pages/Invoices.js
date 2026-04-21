import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getInvoices, downloadInvoicePdf } from '../services/api';
import './Invoices.css';

function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const res = await getInvoices();
        setInvoices(res.data);
      } catch (err) {
        console.error('Failed to load invoices');
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  const handleDownloadPdf = async (invoiceId) => {
    setDownloading(invoiceId);
    try {
      const res = await downloadInvoicePdf(invoiceId);
      // Create a download link for the PDF blob
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${invoiceId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download PDF');
    } finally {
      setDownloading(null);
    }
  };

  if (loading) return (
    <div><Navbar />
      <div className="loading">Loading invoices...</div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className="invoices-container">
        <h2 className="invoices-title">My Invoices</h2>
        <p className="invoices-subtitle">Download your invoices as PDF</p>

        {invoices.length === 0 ? (
          <div className="empty-state">
            No invoices found. Subscribe to a plan first.
          </div>
        ) : (
          <div className="invoices-table-wrapper">
            <table className="invoices-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Invoice ID</th>
                  <th>Plan</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice, index) => (
                  <tr key={invoice.id}>
                    <td>{index + 1}</td>
                    <td><span className="invoice-id">INV-{invoice.id}</span></td>
                    <td>{invoice.subscription?.plan?.name || 'Plan'}</td>
                    <td><span className="amount">₹{invoice.amount}</span></td>
                    <td>{invoice.generatedDate}</td>
                    <td>
                      <button
                        className="pdf-btn"
                        onClick={() => handleDownloadPdf(invoice.id)}
                        disabled={downloading === invoice.id}
                      >
                        {downloading === invoice.id ? '⏳ Downloading...' : '📄 Download PDF'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Invoices;