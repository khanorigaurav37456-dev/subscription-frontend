import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  getPlans,
  createSubscription,
  createPaymentOrder,
  verifyPayment
} from '../services/api';
import './Plans.css';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

function Plans() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await getPlans();
        setPlans(res.data);
      } catch (err) {
        setError('Failed to load plans.');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId, planName) => {
  setSubscribing(planId);
  setMessage('');
  setError('');

  try {
    const userId = localStorage.getItem('userId');

    // Step 1: Create subscription first
    const subscriptionRes = await createSubscription({
      userId: Number(userId),
      planId
    });

    const invoiceId = subscriptionRes.data.invoiceId;

    // Step 2: Create Razorpay order
    const orderRes = await createPaymentOrder({
      invoiceId: invoiceId
    });

    const order = orderRes.data;

    // Step 3: Open Razorpay popup
    const options = {
      key: 'rzp_test_SfJ1tqQ3iEtcGE',
      amount: order.amount,
      currency: order.currency || 'INR',
      name: 'SubBilling',
      description: planName,
      order_id: order.razorpayOrderId,

      handler: async function (response) {
        try {
          await verifyPayment({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id
          });

          toast.success('Payment successful! Subscription activated.');
          setTimeout(() => navigate('/invoices'), 1500);
        } catch (err) {
          toast.error('Payment verification failed.');
        }
      },

      prefill: {
        name: localStorage.getItem('userName') || '',
        email: localStorage.getItem('userName') || ''
      },

      theme: {
        color: '#6C63FF'
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();

  } catch (err) {
    setError(err.response?.data?.error || 'Subscription or payment failed.');
  } finally {
    setSubscribing(null);
  }
};

 if (loading) return (
  <div>
    <Navbar />
    <Loader />
  </div>
);

  return (
    <div>
      <Navbar />
      <div className="plans-container">
        <h2 className="plans-title">Choose a Plan</h2>
        <p className="plans-subtitle">Select the plan that works best for you</p>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div key={plan.id} className={`plan-card ${index === 1 ? 'featured' : ''}`}>
              {index === 1 && <div className="featured-badge">Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                ₹{plan.price}
                <span>/month</span>
              </div>
              <div className="plan-duration">
                ✅ Valid for {plan.durationInDays} days
              </div>
              <button
                className="subscribe-btn"
                onClick={() => handleSubscribe(plan.id, plan.name)}
                disabled={subscribing === plan.id}
              >
                {subscribing === plan.id ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Plans;