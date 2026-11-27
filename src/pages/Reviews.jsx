import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ThumbsUp, X, ChevronDown } from 'lucide-react';
import { reviews as seedReviews } from '../data/reviews';
import { restaurants } from '../data/restaurants';
import { useToast } from '../components/Toast';
import '../styles/reviews.css';

const REVIEWS_KEY = 'fh_reviews';

function loadReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(REVIEWS_KEY));
    return saved || seedReviews;
  } catch {
    return seedReviews;
  }
}

function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(s)}
          style={{ padding: 2 }}
        >
          <Star
            size={28}
            fill={(hovered || value) >= s ? 'var(--secondary)' : 'transparent'}
            color={(hovered || value) >= s ? 'var(--secondary)' : 'var(--border-strong)'}
            style={{ transition: 'fill 0.1s, color 0.1s' }}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-xl)',
        padding: 24,
        border: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 16 }}>
        <img
          src={review.avatar || `https://i.pravatar.cc/80?u=${review.id}`}
          alt={review.name}
          style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          onError={(e) => { e.target.src = `https://i.pravatar.cc/80?u=${review.id}`; }}
          loading="eager"
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 4 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{review.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {review.restaurantName}
                {review.verified && <span style={{ marginLeft: 8, color: '#27AE60', fontSize: 11 }}>✓ Verified</span>}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} fill={s <= review.rating ? 'var(--secondary)' : 'transparent'} color={s <= review.rating ? 'var(--secondary)' : 'var(--border-strong)'} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {review.title && (
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 400, marginBottom: 8 }}>
          {review.title}
        </div>
      )}
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{review.text}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
        <span>
          {review.dish && <span>🍴 {review.dish} · </span>}
          {new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
        {review.helpful != null && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ThumbsUp size={12} /> {review.helpful} helpful
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const [all, setAll] = useState(loadReviews);
  const [restaurantFilter, setRestaurantFilter] = useState('all');
  const [starFilter, setStarFilter] = useState(0);
  const [sort, setSort] = useState('newest');
  const [modalOpen, setModalOpen] = useState(false);
  const addToast = useToast();

  // Form
  const [form, setForm] = useState({ name: '', restaurantId: 'spice-route', rating: 0, text: '', dish: '' });
  const [errors, setErrors] = useState({});

  function handleFormChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((e2) => ({ ...e2, [e.target.name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Your name is required.';
    if (!form.text.trim() || form.text.length < 20) e.text = 'Review must be at least 20 characters.';
    if (form.rating === 0) e.rating = 'Please select a rating.';
    return e;
  }

  function submitReview(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const restaurant = restaurants.find((r) => r.id === form.restaurantId);
    const newReview = {
      id: `user-${Date.now()}`,
      name: form.name,
      avatar: `https://i.pravatar.cc/80?u=${Date.now()}`,
      restaurantId: form.restaurantId,
      restaurantName: restaurant?.name || '',
      rating: form.rating,
      title: '',
      text: form.text,
      dish: form.dish,
      date: new Date().toISOString().split('T')[0],
      verified: false,
      helpful: 0,
    };
    const updated = [newReview, ...all];
    setAll(updated);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
    addToast('Your review has been submitted!', 'success');
    setModalOpen(false);
    setForm({ name: '', restaurantId: 'spice-route', rating: 0, text: '', dish: '' });
  }

  const filtered = all
    .filter((r) => restaurantFilter === 'all' || r.restaurantId === restaurantFilter)
    .filter((r) => starFilter === 0 || r.rating === starFilter)
    .sort((a, b) => {
      if (sort === 'newest') return new Date(b.date) - new Date(a.date);
      if (sort === 'highest') return b.rating - a.rating;
      if (sort === 'helpful') return (b.helpful || 0) - (a.helpful || 0);
      return 0;
    });

  const avg = all.length > 0 ? (all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(1) : 0;
  const dist = [5, 4, 3, 2, 1].map((s) => ({
    star: s,
    count: all.filter((r) => r.rating === s).length,
    pct: Math.round((all.filter((r) => r.rating === s).length / all.length) * 100),
  }));

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>What Diners Say</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 400, letterSpacing: '-0.02em' }}>
              Guest <em style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Reviews</em>
            </h1>
          </div>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            Write a Review
          </button>
        </div>

        {/* Rating overview */}
        <div className="reviews-overview">
          <div className="reviews-overview-score">
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 72, fontWeight: 400, lineHeight: 1, color: 'var(--text-primary)' }}>{avg}</div>
            <div style={{ display: 'flex', gap: 4, margin: '8px 0' }}>
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={20} fill={s <= Math.round(avg) ? 'var(--secondary)' : 'transparent'} color={s <= Math.round(avg) ? 'var(--secondary)' : 'var(--border-strong)'} />
              ))}
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{all.length} reviews</div>
          </div>
          <div className="reviews-overview-dist">
            {dist.map(({ star, count, pct }) => (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', width: 24, textAlign: 'right' }}>{star}</span>
                <Star size={13} fill="var(--secondary)" color="var(--secondary)" />
                <div style={{ flex: 1, height: 8, background: 'var(--surface-soft)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: 'var(--secondary)', borderRadius: 4, transition: 'width 0.5s var(--ease-out)' }} />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 28 }}>{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {[{ id: 'all', label: 'All' }, ...restaurants.map((r) => ({ id: r.id, label: r.name.split(' ')[0] + ' ' + r.name.split(' ')[1] }))].map((r) => (
              <button
                key={r.id}
                onClick={() => setRestaurantFilter(r.id)}
                style={{
                  padding: '7px 16px', borderRadius: 'var(--radius-pill)', fontSize: 13, fontWeight: 500,
                  background: restaurantFilter === r.id ? 'var(--primary)' : 'var(--surface)',
                  color: restaurantFilter === r.id ? '#fff' : 'var(--text-secondary)',
                  border: restaurantFilter === r.id ? 'none' : '1.5px solid var(--border)',
                  transition: 'all 0.2s',
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, marginLeft: 'auto', flexWrap: 'wrap' }}>
            {[0, 5, 4, 3].map((s) => (
              <button
                key={s}
                onClick={() => setStarFilter(s)}
                style={{
                  padding: '7px 14px', borderRadius: 'var(--radius-pill)', fontSize: 13, fontWeight: 500,
                  background: starFilter === s ? 'var(--secondary)' : 'var(--surface)',
                  color: starFilter === s ? '#fff' : 'var(--text-secondary)',
                  border: starFilter === s ? 'none' : '1.5px solid var(--border)',
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 4,
                }}
              >
                {s === 0 ? 'All' : <><Star size={12} /> {s}+</>}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ appearance: 'none', padding: '9px 32px 9px 14px', borderRadius: 'var(--radius-pill)', border: '1.5px solid var(--border)', fontSize: 13, fontWeight: 500, cursor: 'pointer', background: 'var(--surface)', color: 'var(--text-primary)' }}>
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
            <ChevronDown size={14} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
          </div>
        </div>

        {/* Reviews grid */}
        <div className="reviews-grid">
          {filtered.map((r) => <ReviewCard key={r.id} review={r} />)}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--text-muted)', gridColumn: '1/-1' }}>
              No reviews match your filters.
            </div>
          )}
        </div>
      </div>

      {/* Review modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ zIndex: 1600 }}
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300 }}
              style={{
                position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                zIndex: 1700, background: 'var(--surface)', borderRadius: 'var(--radius-xl)',
                padding: 32, maxWidth: 500, width: 'calc(100vw - 32px)',
                boxShadow: 'var(--shadow-xl)', maxHeight: '90vh', overflowY: 'auto',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 400 }}>Write a Review</h3>
                <button onClick={() => setModalOpen(false)}><X size={20} color="var(--text-secondary)" /></button>
              </div>
              <form onSubmit={submitReview} noValidate>
                {/* Name */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Your Name</label>
                  <input name="name" value={form.name} onChange={handleFormChange} placeholder="e.g. Priya Sharma"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1.5px solid ${errors.name ? 'var(--primary)' : 'var(--border)'}`, outline: 'none', fontSize: 14 }}
                  />
                  {errors.name && <div style={{ color: 'var(--primary)', fontSize: 12, marginTop: 4 }}>{errors.name}</div>}
                </div>
                {/* Restaurant */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Restaurant</label>
                  <select name="restaurantId" value={form.restaurantId} onChange={handleFormChange}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid var(--border)', fontSize: 14, background: 'var(--surface)', color: 'var(--text-primary)' }}
                  >
                    {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                {/* Dish */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Dish (optional)</label>
                  <input name="dish" value={form.dish} onChange={handleFormChange} placeholder="What did you order?"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid var(--border)', outline: 'none', fontSize: 14 }}
                  />
                </div>
                {/* Rating */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8 }}>Rating</label>
                  <StarPicker value={form.rating} onChange={(v) => { setForm((f) => ({ ...f, rating: v })); setErrors((e) => ({ ...e, rating: '' })); }} />
                  {errors.rating && <div style={{ color: 'var(--primary)', fontSize: 12, marginTop: 4 }}>{errors.rating}</div>}
                </div>
                {/* Review */}
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Your Review</label>
                  <textarea name="text" value={form.text} onChange={handleFormChange} placeholder="Tell us about your experience…" rows={4}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1.5px solid ${errors.text ? 'var(--primary)' : 'var(--border)'}`, outline: 'none', fontSize: 14, resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                  />
                  {errors.text && <div style={{ color: 'var(--primary)', fontSize: 12, marginTop: 4 }}>{errors.text}</div>}
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Review
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
