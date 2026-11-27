import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, AtSign, Globe, Share2, Video, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useToast } from './Toast';

const NEWSLETTER_KEY = 'fh_newsletter_subs';

export default function Footer() {
  const [email, setEmail] = useState('');
  const addToast = useToast();

  function handleNewsletter(e) {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    const subs = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || '[]');
    if (subs.includes(email)) {
      addToast('You are already subscribed!', 'info');
      return;
    }
    subs.push(email);
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(subs));
    addToast('Welcome! You\'re now subscribed to our journal.', 'success');
    setEmail('');
  }

  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(255,255,255,0.75)', padding: '64px var(--container-pad) 32px' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
            gap: 48,
            paddingBottom: 48,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UtensilsCrossed size={18} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#fff', fontWeight: 400 }}>
                Foodie Hub
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: 'rgba(255,255,255,0.55)', maxWidth: 280, marginBottom: 24 }}>
              Discover flavours worth slowing down for. Premium food from curated partner restaurants, delivered to your door.
            </p>
            {/* Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {[
                { icon: <MapPin size={14} />, text: 'Connaught Place, New Delhi & Koramangala, Bengaluru' },
                { icon: <Phone size={14} />, text: '+91 11 4567 8901' },
                { icon: <Mail size={14} />, text: 'hello@foodiehub.in' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13 }}>
                  <span style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: 2 }}>{icon}</span>
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>{text}</span>
                </div>
              ))}
            </div>
            {/* Social */}
            <div style={{ display: 'flex', gap: 10 }}>
              {[AtSign, Globe, Share2, Video].map((Icon, i) => (
                <button
                  key={i}
                  style={{
                    width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                  aria-label="Social"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
              Quick Links
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/restaurants', label: 'Restaurants' },
                { to: '/offers', label: 'Offers' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/journal', label: 'Journal' },
                { to: '/reviews', label: 'Reviews' },
                { to: '/order', label: 'Order Now' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => { e.target.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.55)'; }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
              Cuisines
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['North Indian', 'Mughlai', 'Tandoor', 'Continental', 'Asian Fusion', 'Healthy Bowls', 'Desserts'].map((c) => (
                <li key={c}>
                  <Link
                    to="/restaurants"
                    style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', transition: 'color 0.15s' }}
                    onMouseEnter={(e) => { e.target.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.55)'; }}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
              Stay in the loop
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: 20 }}>
              New restaurants, exclusive offers, and food stories — delivered to your inbox weekly.
            </p>
            <form onSubmit={handleNewsletter}>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  style={{
                    flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 10, padding: '10px 14px', color: '#fff', fontSize: 14,
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: 42, height: 42, borderRadius: 10, background: 'var(--primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--primary-dark)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--primary)'; }}
                >
                  <ArrowRight size={16} color="#fff" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 24, fontSize: 12, color: 'rgba(255,255,255,0.3)',
            flexWrap: 'wrap', gap: 12,
          }}
        >
          <span>© 2026 Foodie Hub. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((t) => (
              <a key={t} href="#" style={{ color: 'rgba(255,255,255,0.3)', transition: 'color 0.15s' }}
                onMouseEnter={(e) => { e.target.style.color = 'rgba(255,255,255,0.7)'; }}
                onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.3)'; }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}
