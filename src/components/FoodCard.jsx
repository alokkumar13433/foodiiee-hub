import { motion } from 'framer-motion';
import { Plus, Minus, Star, Clock, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import { restaurants } from '../data/restaurants';

export default function FoodCard({ item, compact = false }) {
  const { addItem, increment, decrement, getItemQuantity } = useCart();
  const addToast = useToast();
  const qty = getItemQuantity(item.id);

  const restaurant = restaurants.find((r) => r.id === item.restaurantId);

  function handleAdd() {
    addItem({ ...item, restaurantName: restaurant?.name });
    addToast(`${item.name} added to cart`, 'success');
  }

  function handleIncrement() {
    increment(item.id);
  }

  function handleDecrement() {
    decrement(item.id);
  }

  return (
    <motion.div
      className="food-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.25s var(--ease-out), box-shadow 0.25s var(--ease-out)',
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(45,30,20,0.12)' }}
    >
      {/* Image */}
      <div
        style={{
          height: compact ? 160 : 200,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s var(--ease-out)' }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=70';
          }}
          loading="lazy"
        />
        {/* Veg indicator */}
        <div
          style={{
            position: 'absolute', top: 10, left: 10,
            background: 'white', borderRadius: 4, padding: '3px 6px',
            display: 'flex', alignItems: 'center', gap: 4,
          }}
        >
          <span className={item.isVeg ? 'veg-dot' : 'nonveg-dot'} />
        </div>
        {/* Tags */}
        {item.tags?.includes('bestseller') && (
          <div
            style={{
              position: 'absolute', top: 10, right: 10,
              background: 'var(--primary)', color: '#fff',
              fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: 'var(--radius-pill)',
              textTransform: 'uppercase',
            }}
          >
            Bestseller
          </div>
        )}
        {item.tags?.includes('trending') && !item.tags?.includes('bestseller') && (
          <div
            style={{
              position: 'absolute', top: 10, right: 10,
              background: 'var(--secondary)', color: '#fff',
              fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: 'var(--radius-pill)',
              textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 3,
            }}
          >
            <Flame size={10} /> Trending
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: compact ? 15 : 17, fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {item.name}
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>
              ₹{item.price}
            </div>
            {item.originalPrice && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                ₹{item.originalPrice}
              </div>
            )}
          </div>
        </div>

        {!compact && (
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {item.description}
          </p>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Star size={12} fill="var(--secondary)" color="var(--secondary)" /> {item.rating}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Clock size={12} /> {item.prepTime}
          </span>
          {!compact && restaurant && (
            <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>
              {restaurant.name}
            </span>
          )}
        </div>

        {/* Add button */}
        {qty === 0 ? (
          <button
            onClick={handleAdd}
            className="btn btn-primary btn-sm"
            style={{ width: '100%' }}
          >
            <Plus size={14} /> Add to cart
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--primary-light)', borderRadius: 'var(--radius-pill)', padding: '4px' }}>
            <button
              onClick={handleDecrement}
              style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', boxShadow: 'var(--shadow-sm)' }}
            >
              <Minus size={14} />
            </button>
            <span style={{ fontWeight: 700, color: 'var(--primary)', minWidth: 24, textAlign: 'center' }}>
              {qty}
            </span>
            <button
              onClick={handleIncrement}
              style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 2px 8px rgba(232,75,44,0.3)' }}
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
