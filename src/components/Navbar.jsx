import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, X, UtensilsCrossed, LogOut, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/restaurants', label: 'Restaurants' },
  { to: '/offers', label: 'Offers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/journal', label: 'Journal' },
  { to: '/reviews', label: 'Reviews' },
];

export default function Navbar({ onSearchOpen }) {
  const { itemCount, setIsOpen } = useCart();
  const { user, logout, isLoggedIn } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenu, setAccountMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    setAccountMenu(false);
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar">
        <Flame size={13} />
        Get 25% off your first order with code <span>WEEKEND25</span> — this weekend only
      </div>

      {/* Main navbar */}
      <div className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
        <nav className="navbar">
          <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
            <div className="nav-logo-mark">
              <UtensilsCrossed size={15} color="#fff" />
            </div>
            <div className="nav-logo-text">
              Foodie <span>Hub</span>
            </div>
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <button className="nav-action-btn" onClick={onSearchOpen} aria-label="Search">
              <Search size={18} />
            </button>

            <div style={{ position: 'relative' }}>
              <button
                className="nav-action-btn"
                onClick={() => (isLoggedIn ? setAccountMenu((v) => !v) : navigate('/login'))}
                aria-label="Account"
              >
                <User size={18} />
              </button>
              {accountMenu && isLoggedIn && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="glass account-menu"
                  style={{
                    position: 'absolute', top: 46, right: 0, borderRadius: 14,
                    padding: 16, minWidth: 180, zIndex: 100,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>
                    {user?.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                    {user?.email}
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6, fontSize: 13,
                      fontWeight: 500, color: 'var(--primary)', width: '100%',
                      padding: '6px 0',
                    }}
                  >
                    <LogOut size={14} /> Sign out
                  </button>
                </motion.div>
              )}
            </div>

            <button
              className="nav-action-btn"
              onClick={() => setIsOpen(true)}
              aria-label="Cart"
              style={{ position: 'relative' }}
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="cart-badge"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            <button
              className="nav-hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{ zIndex: 1099 }}
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            >
              <div className="mobile-drawer-header">
                <div className="nav-logo">
                  <div className="nav-logo-mark">
                    <UtensilsCrossed size={15} color="#fff" />
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)} aria-label="Close">
                  <X size={20} color="var(--text-secondary)" />
                </button>
              </div>
              <nav className="mobile-nav-links">
                {NAV_LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mobile-drawer-actions">
                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    <LogOut size={15} /> Sign out
                  </button>
                ) : (
                  <Link to="/login" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Link>
                )}
                <Link to="/order" className="btn btn-ghost" style={{ width: '100%' }} onClick={() => setMobileOpen(false)}>
                  Order now
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
