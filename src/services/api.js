import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080',
});

API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem('refreshToken')
    ) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(
          'http://localhost:8080/users/refresh-token',
          {
            refreshToken: localStorage.getItem('refreshToken')
          }
        );

        const newAccessToken = response.data.accessToken;

        localStorage.setItem('token', newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return API(originalRequest);
      } catch (err) {
        localStorage.clear();
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const loginUser = (data) => API.post('/users/login', data);
export const registerUser = (data) => API.post('/users/register', data);
export const forgotPassword = (data) =>
  API.post('/users/forgot-password', data);
export const resetPassword = (data) =>
  API.post('/users/reset-password', data);


// Plans
export const getPlans = () => API.get('/plans');
export const createPlan = (data) => API.post('/plans', data);
export const deletePlan = (id) => API.delete(`/plans/${id}`);

// Subscriptions
export const getSubscriptions = () => API.get('/subscriptions');
export const createSubscription = (data) => API.post('/subscriptions', data);

// Invoices
export const getInvoices = () => API.get('/invoices');
export const getInvoiceById = (id) => API.get(`/invoices/${id}`);
export const downloadInvoicePdf = (invoiceId) =>
  API.get(`/invoices/${invoiceId}/pdf`, { responseType: 'blob' });

// Payments
export const createPaymentOrder = (data) => API.post('/payments/create-order', data);
export const verifyPayment = (data) => API.post('/payments/verify', data);
export const getPaymentHistory = () => API.get('/payments/history');
export const exportPayments = () => API.get('/payments/export', { responseType: 'blob' });

// Admin
export const getAdminDashboard = () => API.get('/admin/dashboard');
export const getAllUsers = () => API.get('/users');
export const deleteUser = (id) => API.delete(`/users/${id}`);

// Activity Logs
export const getActivityLogs = () => API.get('/logs');
