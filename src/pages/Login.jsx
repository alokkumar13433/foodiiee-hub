import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import '../styles/auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const addToast = useToast();
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.email) e.email = 'Email is required.';
    else if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address.';
    if (!form.password) e.password = 'Password is required.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const res = login(form);
    if (res.success) {
      addToast('Welcome back!', 'success');
      navigate('/');
    } else {
      setErrors({ password: res.error });
    }
  }

  return (
    <div className="auth-page">
      {/* Form side */}
      <div className="auth-form-side">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="auth-form-wrap"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
            <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UtensilsCrossed size={15} color="#fff" />
            </div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: 18 }}>Foodie Hub</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 400, marginBottom: 8 }}>Welcome back.</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
            Sign in to continue your food journey.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div style={{ marginBottom: 20 }}>
              <label className="auth-label">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`auth-input ${errors.email ? 'error' : ''}`}
              />
              {errors.email && <div className="auth-error">{errors.email}</div>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: 12 }}>
              <label className="auth-label">Password</label>
              <div className={`auth-input-wrap ${errors.password ? 'error' : ''}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Your password"
                  className="auth-input no-border"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{ padding: 4, color: 'var(--text-muted)' }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <div className="auth-error">{errors.password}</div>}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  style={{ accentColor: 'var(--primary)', width: 16, height: 16 }}
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => addToast('Password reset is not available in this demo.', 'info')}
                style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600 }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px 28px', fontSize: 15 }}>
              Sign In
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 28, fontSize: 14, color: 'var(--text-secondary)' }}>
            New to Foodie Hub?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Image side */}
      <div className="auth-image-side">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
          alt="Delicious food"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=70'; }}
        />
        <div className="auth-image-overlay">
          <div style={{ maxWidth: 380 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, color: '#fff', fontWeight: 400, lineHeight: 1.2, marginBottom: 16 }}>
              "Every meal tells a story."
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.7 }}>
              Join 2,000+ food lovers discovering their next favourite meal. Your table is waiting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
