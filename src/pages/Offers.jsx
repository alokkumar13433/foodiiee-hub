import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Tag, Truck, Percent, Gift, Star } from 'lucide-react';
import { offers } from '../data/offers';
import { useToast } from '../components/Toast';
import '../styles/offers.css';

const TYPE_ICONS = {
  percentage: Percent,
  flat: Tag,
  'free-delivery': Truck,
  combo: Gift,
};

function OfferCard({ offer, featured = false }) {
  const [copied, setCopied] = useState(false);
  const addToast = useToast();

  function copyCode() {
    navigator.clipboard.writeText(offer.code).catch(() => {});
    setCopied(true);
    addToast(`Code "${offer.code}" copied!`, 'success');
    setTimeout(() => setCopied(false), 2500);
  }

  const Icon = TYPE_ICONS[offer.type] || Tag;

  if (featured) {
    return (
      <motion.div
        className="offer-featured"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ '--offer-color': offer.color }}
      >
        <div className="offer-featured-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 10, display: 'flex' }}>
              <Icon size={20} color="#fff" />
            </div>
            {offer.badge && (
              <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', padding: '3px 10px', borderRadius: 'var(--radius-pill)', textTransform: 'uppercase' }}>
                {offer.badge}
              </span>
            )}
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3vw, 42px)', color: '#fff', fontWeight: 400, marginBottom: 10, lineHeight: 1.15 }}>
            {offer.title}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.65, marginBottom: 24, maxWidth: 460 }}>
            {offer.description}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div className="coupon-code-box" style={{ background: 'rgba(255,255,255,0.15)', border: '1.5px dashed rgba(255,255,255,0.4)', borderRadius: 10, padding: '10px 20px' }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, letterSpacing: '0.1em', fontSize: 16, color: '#fff' }}>
                {offer.code}
              </span>
            </div>
            <button
              onClick={copyCode}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 22px',
                background: '#fff', color: offer.color, borderRadius: 'var(--radius-pill)',
                fontWeight: 700, fontSize: 14, transition: 'all 0.2s',
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
          <div style={{ marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
            Valid until {new Date(offer.validUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            {offer.minOrder > 0 && ` · Min order ₹${offer.minOrder}`}
          </div>
        </div>
        <div className="offer-featured-image">
          <img
            src={offer.image}
            alt={offer.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="offer-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ '--offer-color': offer.color }}
    >
      <div className="offer-card-top" style={{ background: offer.color }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 8, padding: 8 }}>
            <Icon size={18} color="#fff" />
          </div>
          {offer.badge && (
            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', padding: '3px 10px', borderRadius: 'var(--radius-pill)', textTransform: 'uppercase' }}>
              {offer.badge}
            </span>
          )}
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginBottom: 4 }}>
            {offer.restaurantName}
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#fff', fontWeight: 400, lineHeight: 1.2 }}>
            {offer.title}
          </div>
        </div>
      </div>

      <div className="offer-card-body">
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
          {offer.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ background: 'var(--surface-soft)', border: '1.5px dashed var(--border-strong)', borderRadius: 8, padding: '8px 14px' }}>
            <span style={{ fontWeight: 700, letterSpacing: '0.08em', fontSize: 14, color: 'var(--text-primary)' }}>
              {offer.code}
            </span>
          </div>
          <button
            onClick={copyCode}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: copied ? 'rgba(39,174,96,0.1)' : 'var(--primary-light)',
              color: copied ? '#27AE60' : 'var(--primary)',
              borderRadius: 'var(--radius-pill)', padding: '8px 16px',
              fontSize: 13, fontWeight: 600,
              transition: 'all 0.2s', border: 'none',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
          {offer.minOrder > 0 && <span>Min ₹{offer.minOrder}</span>}
          {offer.maxDiscount > 0 && <span>Max ₹{offer.maxDiscount} off</span>}
          <span style={{ marginLeft: 'auto' }}>
            Until {new Date(offer.validUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Offers() {
  const featured = offers.filter((o) => o.featured);
  const rest = offers.filter((o) => !o.featured);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div className="section-eyebrow" style={{ marginBottom: 8 }}>Deals & Discounts</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 400, letterSpacing: '-0.02em' }}>
            Today's Best <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Offers</em>
          </h1>
        </div>

        {/* Featured offers */}
        {featured.map((o) => <OfferCard key={o.id} offer={o} featured />)}

        {/* All offers grid */}
        <div style={{ marginTop: 48 }}>
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400 }}>More Deals</h2>
          </div>
          <div className="offers-grid">
            {rest.map((o) => <OfferCard key={o.id} offer={o} />)}
          </div>
        </div>

        {/* Info banner */}
        <div style={{ marginTop: 48, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 48, height: 48, background: 'var(--secondary-light)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Star size={22} color="var(--secondary)" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 4 }}>
              How to use a coupon code
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Copy the code, add items to your cart, then enter it at the payment step in your order. Codes are case-sensitive and subject to minimum order conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
