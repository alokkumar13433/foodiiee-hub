import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, Clock, ArrowRight, ChevronRight, Truck, Users, Award, Sparkles } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { menuItems, categories, getPopularItems } from '../data/menu';
import FoodCard from '../components/FoodCard';
import '../styles/home.css';

// ── Craving Quiz ─────────────────────────────────────────────
const QUIZ_STEPS = {
  1: {
    question: 'What are you craving today?',
    subtitle: 'Pick a flavour direction and we\'ll find the perfect dish.',
    options: [
      { id: 'indian', label: 'Indian Spice Trail', emoji: '🌶️', desc: 'Bold, aromatic, deeply comforting' },
      { id: 'continental', label: 'Continental Comfort', emoji: '🍔', desc: 'Relaxed, global, crowd-pleasing' },
      { id: 'asian', label: 'Asian Fusion', emoji: '🥢', desc: 'Light, umami, beautifully layered' },
      { id: 'healthy', label: 'Healthy Bowls', emoji: '🥗', desc: 'Nourishing, balanced, satisfying' },
    ],
  },
  2: {
    indian: {
      question: 'Which mood are you in?',
      options: [
        { id: 'feast', label: 'Full feast mode', emoji: '🍛' },
        { id: 'quick', label: 'Something quick', emoji: '⚡' },
        { id: 'veggie', label: 'Going vegetarian', emoji: '🌿' },
      ],
    },
    continental: {
      question: 'What kind of meal?',
      options: [
        { id: 'burger', label: 'Burger & bites', emoji: '🍔' },
        { id: 'pasta', label: 'Pasta & mains', emoji: '🍝' },
        { id: 'light', label: 'Light and fresh', emoji: '🥬' },
      ],
    },
    asian: {
      question: 'Your Asian mood today?',
      options: [
        { id: 'bao', label: 'Steamed bao & sliders', emoji: '🥟' },
        { id: 'bowl', label: 'Rice & teriyaki bowls', emoji: '🍚' },
        { id: 'noodles', label: 'Noodles & soup', emoji: '🍜' },
      ],
    },
    healthy: {
      question: 'What matters most today?',
      options: [
        { id: 'protein', label: 'High protein', emoji: '💪' },
        { id: 'light', label: 'Low calorie', emoji: '✨' },
        { id: 'plant', label: 'Plant-based', emoji: '🌱' },
      ],
    },
  },
};

const QUIZ_RESULTS = {
  indian_feast: ['sr-001', 'sr-002', 'sr-004'],
  indian_quick: ['sr-005', 'sr-002', 'sr-008'],
  indian_veggie: ['sr-003', 'sr-007', 'sr-009'],
  continental_burger: ['ub-001', 'ub-006', 'ub-003'],
  continental_pasta: ['ub-009', 'ub-008', 'ub-007'],
  continental_light: ['ub-003', 'ub-007', 'ub-002'],
  asian_bao: ['ub-006', 'ub-001', 'ub-003'],
  asian_bowl: ['ub-002', 'ub-007', 'ub-005'],
  asian_noodles: ['ub-009', 'ub-002', 'ub-005'],
  healthy_protein: ['ub-002', 'sr-004', 'ub-007'],
  healthy_light: ['ub-003', 'ub-007', 'ub-005'],
  healthy_plant: ['sr-003', 'ub-007', 'sr-009'],
};

function CravingQuiz() {
  const [step, setStep] = useState(1);
  const [craving, setCraving] = useState(null);
  const [mood, setMood] = useState(null);
  const [done, setDone] = useState(false);

  function pickCraving(id) {
    setCraving(id);
    setStep(2);
  }

  function pickMood(id) {
    setMood(id);
    setDone(true);
  }

  function reset() {
    setStep(1);
    setCraving(null);
    setMood(null);
    setDone(false);
  }

  const resultKey = craving && mood ? `${craving}_${mood}` : null;
  const resultIds = resultKey ? QUIZ_RESULTS[resultKey] || [] : [];
  const resultItems = resultIds.map((id) => menuItems.find((m) => m.id === id)).filter(Boolean);

  const step2Data = craving ? QUIZ_STEPS[2][craving] : null;

  return (
    <section style={{ background: 'var(--dark)', borderRadius: 'var(--radius-2xl)', padding: 'clamp(32px, 5vw, 64px)', overflow: 'hidden', position: 'relative' }}>
      {/* BG accent */}
      <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(232,75,44,0.07)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <div className="label-primary" style={{ marginBottom: 16 }}>
          <Sparkles size={12} style={{ display: 'inline', marginRight: 4 }} />
          Personalised for you
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.3 }}
            >
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#fff', fontWeight: 400, marginBottom: 10 }}>
                {step === 1 ? QUIZ_STEPS[1].question : step2Data?.question}
              </h2>
              {step === 1 && (
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 36 }}>
                  {QUIZ_STEPS[1].subtitle}
                </p>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: step === 2 ? 32 : 0 }}>
                {(step === 1 ? QUIZ_STEPS[1].options : step2Data?.options || []).map((opt) => (
                  <motion.button
                    key={opt.id}
                    onClick={() => step === 1 ? pickCraving(opt.id) : pickMood(opt.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '20px 16px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(232,75,44,0.15)'; e.currentTarget.style.borderColor = 'rgba(232,75,44,0.4)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{opt.emoji}</div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{opt.label}</div>
                    {opt.desc && <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{opt.desc}</div>}
                  </motion.button>
                ))}
              </div>
              {step === 2 && (
                <button onClick={reset} style={{ marginTop: 20, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
                  ← Start over
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 36px)', color: '#fff', fontWeight: 400, marginBottom: 8 }}>
                Perfect picks for you
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32 }}>Based on your preferences, we think you'll love these.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, textAlign: 'left' }}>
                {resultItems.map((item) => (
                  <div
                    key={item.id}
                    style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: 140, objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=70'; }}
                    />
                    <div style={{ padding: 14 }}>
                      <div style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.name}</div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 12 }}>₹{item.price}</div>
                      <FoodCard item={item} compact />
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={reset} style={{ marginTop: 28, color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
                Take the quiz again →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── Main Home ─────────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate();
  const popularItems = getPopularItems();

  return (
    <div>
      {/* ── Hero ─────────────────────────── */}
      <section className="hero">
        <div className="hero-content container" style={{ maxWidth: 'none', paddingRight: 'clamp(24px, 4vw, 80px)' }}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            Free delivery on orders above ₹499
          </motion.div>

          <motion.h1
            className="hero-headline"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Good food.<br />
            <em>Better moods.</em>
          </motion.h1>

          <motion.p
            className="hero-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Discover flavours worth slowing down for. Your next favourite meal is just a few clicks away.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/restaurants" className="btn btn-primary">
              Explore the Menu <ArrowRight size={16} />
            </Link>
            <Link to="/order" className="btn btn-secondary">
              Order Now
            </Link>
          </motion.div>

          <motion.div
            className="hero-info-strip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {[
              { num: '2', label: 'Premium Restaurants' },
              { num: '30+', label: 'Menu Items' },
              { num: '4.7★', label: 'Average Rating' },
              { num: '25 min', label: 'Avg Delivery' },
            ].map(({ num, label }, i) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                {i > 0 && <div className="hero-stat-divider" />}
                <div className="hero-stat">
                  <div className="hero-stat-num">{num}</div>
                  <div className="hero-stat-label">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Image side */}
        <div className="hero-image-side">
          <motion.img
            src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=900&q=80"
            alt="Delicious food spread"
            className="hero-main-image"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80'; }}
          />

          {/* Delivery badge */}
          <motion.div
            className="hero-delivery-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="hero-delivery-badge-dot" />
            <span>Live delivery tracking</span>
          </motion.div>

          {/* Floating card */}
          <motion.div
            className="hero-floating-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
          >
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80"
              alt="Dum Biryani"
              className="hero-floating-card-img"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70'; }}
            />
            <div>
              <div className="hero-floating-card-label">Today's Special</div>
              <div className="hero-floating-card-name">Dum Biryani</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <Star size={11} fill="var(--secondary)" color="var(--secondary)" />
                <span style={{ fontSize: 12, fontWeight: 600 }}>4.9</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· ₹349</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        {/* ── Featured Restaurants ─────────── */}
        <section className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Our Partners</div>
              <h2 className="section-title">Featured <em>Restaurants</em></h2>
            </div>
            <Link to="/restaurants" className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}>
              View all <ChevronRight size={15} />
            </Link>
          </div>
          <div className="restaurants-grid">
            {restaurants.map((r) => (
              <motion.div
                key={r.id}
                className="restaurant-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => navigate(`/restaurants?restaurant=${r.id}`)}
              >
                <div className="restaurant-card-img-wrap">
                  <img
                    src={r.coverImage}
                    alt={r.name}
                    className="restaurant-card-img"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=70'; }}
                    loading="lazy"
                  />
                  {r.featured && (
                    <div className="restaurant-card-badge">
                      <span className="badge badge-primary">Featured</span>
                    </div>
                  )}
                  {r.isOpen && <div className="restaurant-card-open">Open Now</div>}
                </div>
                <div className="restaurant-card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 className="restaurant-card-name">{r.name}</h3>
                      <div className="restaurant-card-loc">
                        <MapPin size={12} /> {r.location}
                      </div>
                    </div>
                  </div>
                  <div className="restaurant-card-meta">
                    <span className="restaurant-card-rating">
                      <Star size={13} fill="var(--secondary)" color="var(--secondary)" /> {r.rating}
                    </span>
                    <span>·</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} /> {r.deliveryTime}
                    </span>
                    <span>·</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Truck size={13} /> ₹{r.deliveryFee}
                    </span>
                  </div>
                  <div className="restaurant-card-cuisine">
                    {r.cuisine.map((c) => (
                      <span key={c} className="cuisine-tag">{c}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Categories ───────────────────── */}
        <section className="section-sm">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Browse by</div>
              <h2 className="section-title">What do you <em>fancy?</em></h2>
            </div>
          </div>
          <div className="categories-scroll-wrap">
            <div className="categories-track">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  className="category-pill"
                  onClick={() => navigate(`/restaurants?category=${cat.id}`)}
                  whileHover={{ y: -4 }}
                >
                  <div className="category-pill-img-wrap">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="category-pill-img"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70'; }}
                    />
                  </div>
                  <span className="category-pill-label">{cat.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Popular Dishes ───────────────── */}
        <section className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Most Ordered</div>
              <h2 className="section-title">Popular <em>right now</em></h2>
            </div>
            <Link to="/restaurants" className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}>
              Full menu <ChevronRight size={15} />
            </Link>
          </div>
          <div className="dishes-grid">
            {popularItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* ── Craving Quiz ─────────────────── */}
        <section className="section-sm">
          <CravingQuiz />
        </section>

        {/* ── Why Us / Trust Strip ─────────── */}
        <section className="section-sm">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 24,
            }}
          >
            {[
              { icon: <Truck size={22} color="var(--primary)" />, title: 'Fast Delivery', desc: 'Most orders delivered in under 35 minutes.' },
              { icon: <Star size={22} color="var(--secondary)" />, title: 'Curated Quality', desc: 'Only restaurants that meet our quality bar.' },
              { icon: <Users size={22} color="var(--primary)" />, title: '2,000+ Happy Diners', desc: 'Trusted by food lovers across two cities.' },
              { icon: <Award size={22} color="var(--secondary)" />, title: 'Real Ingredients', desc: 'No shortcuts. No compromise on freshness.' },
            ].map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '28px 24px',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ marginBottom: 12 }}>{icon}</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 400, marginBottom: 6 }}>{title}</div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA Banner ───────────────────── */}
        <section className="section-sm" style={{ paddingBottom: 'var(--space-16)' }}>
          <div className="cta-banner">
            <div>
              <div className="label cta-banner-label">Limited time</div>
              <h2 className="cta-banner-title">Your first order,<br />25% off.</h2>
              <p className="cta-banner-sub">
                Use code <strong style={{ color: 'var(--secondary)' }}>WEEKEND25</strong> at checkout.
                Valid on all orders above ₹499 from Spice Route Kitchen.
              </p>
              <div className="cta-banner-actions">
                <Link to="/order" className="btn btn-primary">
                  Order Now <ArrowRight size={16} />
                </Link>
                <Link to="/offers" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
                  View All Offers
                </Link>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80"
              alt="Delicious food"
              className="cta-banner-img"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
