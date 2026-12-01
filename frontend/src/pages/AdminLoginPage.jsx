import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiExternalLink, FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import PasswordField from '../components/PasswordField';
import Meta from '../components/Meta';
import './AdminLoginPage.css';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const { data } = await axios.post('/api/auth/admin/login', {
        email: email.toLowerCase().trim(),
        password,
      });
      localStorage.setItem('adminInfo', JSON.stringify(data));
      toast.success('Admin login successful!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Meta title="Admin Login | Maa Gayatri General Store" noIndex={true} />
      <div className="admin-login-page">
        <header className="admin-login-header">
          <div className="admin-login-brand">
            <img
              src="/logo.png"
              alt="Maa Gayatri General Store"
              className="admin-login-logo"
            />
            <div className="admin-login-brand-text">
              <span className="admin-login-brand-name">Maa Gayatri General Store</span>
              <span className="admin-login-brand-tag">Admin Portal</span>
            </div>
          </div>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-login-public-btn"
          >
            <span>Public Site</span>
            <FiExternalLink aria-hidden="true" />
          </a>
        </header>

        <main className="admin-login-main">
          <div className="admin-login-card">
            <div className="admin-login-card-header">
              <div className="admin-login-icon-badge">
                <img
                  src="/logo.png"
                  alt="Maa Gayatri General Store"
                  className="admin-login-badge-img"
                />
              </div>
              <h1>Admin Sign In</h1>
              <p>Sign in with your administrator credentials to manage store operations.</p>
            </div>

            <form className="admin-login-form" onSubmit={submitHandler}>
              <div className="admin-login-field">
                <label htmlFor="email">Email Address</label>
                <div className="admin-login-input-wrap">
                  <FiMail className="admin-login-input-icon" aria-hidden="true" />
                  <input
                    type="email"
                    id="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="admin-login-field">
                <label htmlFor="password">Password</label>
                <div className="admin-login-input-wrap admin-login-password-wrap">
                  <FiLock className="admin-login-input-icon" aria-hidden="true" />
                  <PasswordField
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="admin-login-submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Signing in...' : 'Sign In to Dashboard'}</span>
                {!isSubmitting && <FiArrowRight aria-hidden="true" />}
              </button>
            </form>

            <div className="admin-login-card-footer">
              <span>Restricted access &middot; Authorized personnel only</span>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminLoginPage;
