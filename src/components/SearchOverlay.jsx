import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { menuItems } from '../data/menu';
import { restaurants } from '../data/restaurants';

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark style={{ background: 'rgba(232,75,44,0.15)', borderRadius: 2, padding: '0 1px' }}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchedDishes = q
    ? menuItems.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      ).slice(0, 5)
    : [];

  const matchedRestaurants = q
    ? restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
          r.location.toLowerCase().includes(q)
      )
    : [];

  const hasResults = matchedDishes.length > 0 || matchedRestaurants.length > 0;

  function goToDish(dish) {
    navigate(`/restaurants?search=${encodeURIComponent(dish.name)}&restaurant=${dish.restaurantId}`);
    onClose();
  }

  function goToRestaurant(r) {
    navigate(`/restaurants?restaurant=${r.id}`);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 1500 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: '10%',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 1600,
              width: '100%',
              maxWidth: 580,
              padding: '0 16px',
            }}
          >
            <div
              className="glass"
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
              }}
            >
              {/* Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                <Search size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes, restaurants, categories…"
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    fontSize: 15,
                    color: 'var(--text-primary)',
                  }}
                />
                {query && (
                  <button onClick={() => setQuery('')}>
                    <X size={16} color="var(--text-muted)" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--surface-soft)', padding: '3px 8px', borderRadius: 6 }}
                >
                  Esc
                </button>
              </div>

              {/* Results */}
              {q && (
                <div style={{ maxHeight: 400, overflowY: 'auto', padding: 12 }}>
                  {!hasResults && (
                    <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
                      <div style={{ fontSize: 24, marginBottom: 8 }}>🍽️</div>
                      <p style={{ fontSize: 14 }}>No results for "{query}"</p>
                    </div>
                  )}

                  {matchedRestaurants.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      <div className="label" style={{ padding: '4px 8px', marginBottom: 6 }}>Restaurants</div>
                      {matchedRestaurants.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => goToRestaurant(r)}
                          style={{
                            width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                            padding: '10px 10px', borderRadius: 10, transition: 'background 0.15s',
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-soft)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--surface-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <UtensilsCrossed size={18} color="var(--text-muted)" />
                          </div>
                          <div style={{ textAlign: 'left' }}>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{highlight(r.name, query)}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.location}</div>
                          </div>
                          <ArrowRight size={14} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                        </button>
                      ))}
                    </div>
                  )}

                  {matchedDishes.length > 0 && (
                    <div>
                      <div className="label" style={{ padding: '4px 8px', marginBottom: 6 }}>Dishes</div>
                      {matchedDishes.map((d) => (
                        <button
                          key={d.id}
                          onClick={() => goToDish(d)}
                          style={{
                            width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                            padding: '8px 10px', borderRadius: 10, transition: 'background 0.15s',
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-soft)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <img
                            src={d.image}
                            alt={d.name}
                            style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                          <div style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{highlight(d.name, query)}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                              {d.category} · ₹{d.price}
                            </div>
                          </div>
                          <span className={d.isVeg ? 'veg-dot' : 'nonveg-dot'} style={{ flexShrink: 0 }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Empty state hint */}
              {!q && (
                <div style={{ padding: '20px 20px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <div className="label" style={{ width: '100%', marginBottom: 8 }}>Try searching</div>
                  {['Biryani', 'Burger', 'Spice Route', 'Desserts', 'Healthy'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setQuery(s)}
                      style={{
                        padding: '5px 14px', borderRadius: 'var(--radius-pill)',
                        background: 'var(--surface-soft)', fontSize: 13, fontWeight: 500,
                        color: 'var(--text-secondary)', border: '1px solid var(--border)',
                        transition: 'all 0.15s',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
