import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import '../styles/auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const addToast = useToast();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email) e.email = 'Email is required.';
    else if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address.';
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const res = register(form);
    if (res.success) {
      addToast('Account created! Welcome to Foodie Hub.', 'success');
      navigate('/');
    } else {
      setErrors({ email: res.error });
    }
  }

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Priya Sharma' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
    { name: 'phone', label: 'Phone', type: 'tel', placeholder: '9876543210' },
  ];

  return (
    <div className="auth-page">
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

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 400, marginBottom: 8 }}>Create your account.</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
            Start your food journey today. No commitments.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {fields.map(({ name, label, type, placeholder }) => (
              <div key={name} style={{ marginBottom: 18 }}>
                <label className="auth-label">{label}</label>
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className={`auth-input ${errors[name] ? 'error' : ''}`}
                />
                {errors[name] && <div className="auth-error">{errors[name]}</div>}
              </div>
            ))}

            {/* Password */}
            <div style={{ marginBottom: 18 }}>
              <label className="auth-label">Password</label>
              <div className={`auth-input-wrap ${errors.password ? 'error' : ''}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  className="auth-input no-border"
                />
                <button type="button" onClick={() => setShowPassword((v) => !v)} style={{ padding: 4, color: 'var(--text-muted)' }}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <div className="auth-error">{errors.password}</div>}
            </div>

            {/* Confirm password */}
            <div style={{ marginBottom: 28 }}>
              <label className="auth-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                className={`auth-input ${errors.confirmPassword ? 'error' : ''}`}
              />
              {errors.confirmPassword && <div className="auth-error">{errors.confirmPassword}</div>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px 28px', fontSize: 15 }}>
              Create Account
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 28, fontSize: 14, color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
          </p>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
            This is a demo application. No real account is created on any server.
          </p>
        </motion.div>
      </div>

      <div className="auth-image-side">
        <img
          src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=900&q=80"
          alt="Delicious food"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=70'; }}
        />
        <div className="auth-image-overlay">
          <div style={{ maxWidth: 380 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, color: '#fff', fontWeight: 400, lineHeight: 1.2, marginBottom: 16 }}>
              The best meals are<br /><em>shared experiences.</em>
            </h2>
            <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
              {[{ n: '2,000+', l: 'Happy Diners' }, { n: '4.7★', l: 'Average Rating' }].map(({ n, l }) => (
                <div key={l}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: '#fff', fontWeight: 400 }}>{n}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
