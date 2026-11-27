import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cart, isOpen, setIsOpen, itemCount, subtotal, deliveryFee, discount, total,
    increment, decrement, removeItem, clearCart,
    showConflictModal, confirmNewCart, cancelConflict, pendingItem,
  } = useCart();

  return (
    <>
      {/* Conflict modal */}
      <AnimatePresence>
        {showConflictModal && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ zIndex: 1600 }}
              onClick={cancelConflict}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300 }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1700,
                background: 'var(--surface)',
                borderRadius: 'var(--radius-xl)',
                padding: 32,
                maxWidth: 400,
                width: 'calc(100vw - 32px)',
                boxShadow: 'var(--shadow-xl)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 16 }}>🛒</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 10, fontWeight: 400 }}>
                Start a new order?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                Your cart has items from <strong>{cart.restaurantName}</strong>. Adding from{' '}
                <strong>{pendingItem?.restaurantName}</strong> will clear your current cart.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={cancelConflict}>
                  Cancel
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={confirmNewCart}>
                  Start New Order
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ zIndex: 1200 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 400,
                maxWidth: '100vw',
                zIndex: 1300,
                display: 'flex',
                flexDirection: 'column',
                background: 'var(--glass-bg)',
                backdropFilter: 'var(--glass-blur)',
                WebkitBackdropFilter: 'var(--glass-blur)',
                borderLeft: '1px solid var(--glass-border)',
                boxShadow: '-8px 0 50px rgba(45,30,20,0.12)',
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ShoppingBag size={20} color="var(--primary)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 400 }}>
                      Your Cart
                    </div>
                    {cart.restaurantName && (
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {cart.restaurantName}
                      </div>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {itemCount > 0 && (
                    <button
                      onClick={clearCart}
                      style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      <Trash2 size={13} /> Clear
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-icon"
                    style={{ background: 'var(--surface-soft)' }}
                  >
                    <X size={16} color="var(--text-secondary)" />
                  </button>
                </div>
              </div>

              {/* Items */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
                {itemCount === 0 ? (
                  <div style={{ textAlign: 'center', paddingTop: 60 }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>🍽️</div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, marginBottom: 8 }}>
                      Your cart is empty
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                      Add something delicious to get started.
                    </p>
                    <button className="btn btn-primary" onClick={() => setIsOpen(false)}>
                      Explore Menu
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <AnimatePresence>
                      {cart.items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          style={{
                            background: 'var(--surface)',
                            borderRadius: 'var(--radius-lg)',
                            padding: 14,
                            display: 'flex',
                            gap: 12,
                            border: '1px solid var(--border)',
                          }}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70'; }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2, lineHeight: 1.3, flex: 1 }}>
                                {item.name}
                              </div>
                              <button onClick={() => removeItem(item.id)} style={{ color: 'var(--text-muted)', marginLeft: 8, flexShrink: 0 }}>
                                <X size={14} />
                              </button>
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
                              ₹{item.price} each
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <button
                                  onClick={() => decrement(item.id)}
                                  style={{ width: 26, height: 26, borderRadius: '50%', border: '1.5px solid var(--border-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}
                                >
                                  <Minus size={12} />
                                </button>
                                <span style={{ fontWeight: 700, fontSize: 14, minWidth: 20, textAlign: 'center' }}>
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => increment(item.id)}
                                  style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>
                                ₹{item.price * item.quantity}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer */}
              {itemCount > 0 && (
                <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span>Delivery fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    {discount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#27AE60' }}>
                        <span>Loyalty discount (5%)</span>
                        <span>− ₹{discount}</span>
                      </div>
                    )}
                    <div
                      style={{
                        display: 'flex', justifyContent: 'space-between',
                        fontSize: 16, fontWeight: 700, color: 'var(--text-primary)',
                        paddingTop: 10, borderTop: '1px solid var(--border)', marginTop: 4,
                      }}
                    >
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                  <Link
                    to="/order"
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => setIsOpen(false)}
                  >
                    Proceed to Order <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
