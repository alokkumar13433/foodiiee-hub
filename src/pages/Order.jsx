import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MapPin, Clock, CreditCard, Package, ChevronRight, Plus, Minus, Star, ArrowLeft } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { menuItems } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import FoodCard from '../components/FoodCard';
import '../styles/order.css';

const STEPS = [
  { id: 1, label: 'Restaurant' },
  { id: 2, label: 'Menu' },
  { id: 3, label: 'Address' },
  { id: 4, label: 'Delivery' },
  { id: 5, label: 'Payment' },
  { id: 6, label: 'Summary' },
];

const TIME_SLOTS = ['11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];

const ORDERS_KEY = 'fh_orders';

function generateOrderId() {
  return 'FH' + Date.now().toString(36).toUpperCase().slice(-6);
}

export default function Order() {
  const { cart, addItem, increment, decrement, getItemQuantity, subtotal, deliveryFee, discount, total, clearCart } = useCart();
  const addToast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedRestaurant, setSelectedRestaurant] = useState(cart.restaurantId || null);
  const [deliveryOption, setDeliveryOption] = useState('asap');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [address, setAddress] = useState({
    name: '', phone: '', house: '', street: '', landmark: '', city: '', state: '', pincode: '',
  });
  const [addressErrors, setAddressErrors] = useState({});

  const restaurantItems = menuItems.filter((m) => m.restaurantId === (selectedRestaurant || 'spice-route'));

  function goTo(s) {
    if (s > step) {
      if (step === 1 && !selectedRestaurant) { addToast('Please select a restaurant first.', 'error'); return; }
      if (step === 2 && cart.items.length === 0) { addToast('Add at least one item to continue.', 'error'); return; }
    }
    setStep(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function next() { goTo(step + 1); }
  function back() { goTo(step - 1); }

  function validateAddress() {
    const e = {};
    if (!address.name.trim()) e.name = 'Name is required';
    if (!address.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter valid 10-digit phone';
    if (!address.house.trim()) e.house = 'House / flat number required';
    if (!address.street.trim()) e.street = 'Street is required';
    if (!address.city.trim()) e.city = 'City is required';
    if (!address.state.trim()) e.state = 'State is required';
    if (!address.pincode.match(/^\d{6}$/)) e.pincode = 'Enter valid 6-digit pincode';
    return e;
  }

  function handleAddressNext() {
    const errs = validateAddress();
    if (Object.keys(errs).length > 0) { setAddressErrors(errs); return; }
    next();
  }

  function handleDeliveryNext() {
    if (deliveryOption === 'schedule' && (!scheduledDate || !scheduledTime)) {
      addToast('Please select a date and time slot.', 'error'); return;
    }
    next();
  }

  function handlePlaceOrder() {
    const id = generateOrderId();
    setOrderId(id);
    const order = {
      id,
      restaurantId: selectedRestaurant,
      restaurantName: restaurants.find((r) => r.id === selectedRestaurant)?.name,
      items: cart.items,
      address,
      deliveryOption,
      scheduledDate: deliveryOption === 'schedule' ? scheduledDate : null,
      scheduledTime: deliveryOption === 'schedule' ? scheduledTime : null,
      paymentMethod,
      subtotal,
      deliveryFee,
      discount,
      total,
      coupon: couponApplied ? coupon : null,
      placedAt: new Date().toISOString(),
    };
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    orders.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    clearCart();
    setStep(6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Tomorrow + next 7 days for scheduling
  const dateOptions = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + 1 + i);
    return d.toISOString().split('T')[0];
  });

  const paymentMethods = [
    { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when your order arrives.' },
    { id: 'upi', label: 'UPI', icon: '📱', desc: 'Pay using any UPI app.' },
    { id: 'card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay.' },
  ];

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Success page - step 6 */}
        {step === 6 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="order-success"
          >
            <div className="order-success-icon">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 14, stiffness: 200 }}
                style={{ width: 80, height: 80, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}
              >
                <Check size={36} color="#fff" strokeWidth={3} />
              </motion.div>
            </div>
            <div className="label" style={{ marginBottom: 8 }}>Order Placed</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, marginBottom: 8 }}>
              Your food is on its way!
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 32 }}>
              Estimated delivery: <strong>30–40 minutes</strong>
            </p>

            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '28px 32px', maxWidth: 500, margin: '0 auto 32px', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                  <div className="label" style={{ marginBottom: 4 }}>Order ID</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 400, color: 'var(--primary)' }}>{orderId}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="label" style={{ marginBottom: 4 }}>Total</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>₹{total + subtotal - subtotal}</div>
                </div>
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                <div>🍴 {restaurants.find((r) => r.id === selectedRestaurant)?.name}</div>
                <div>📍 {address.house}, {address.street}, {address.city}</div>
                <div>💳 {paymentMethods.find((p) => p.id === paymentMethod)?.label}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary">Back to Home</Link>
              <Link to="/restaurants" className="btn btn-secondary">Explore Menu</Link>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Step indicator */}
            <div className="order-steps">
              {STEPS.filter((s) => s.id < 6).map((s, i) => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
                  <button
                    onClick={() => s.id < step && goTo(s.id)}
                    className={`order-step-pill ${step === s.id ? 'active' : ''} ${step > s.id ? 'done' : ''}`}
                  >
                    <span className="order-step-number">
                      {step > s.id ? <Check size={12} strokeWidth={3} /> : s.id}
                    </span>
                    <span className="order-step-label">{s.label}</span>
                  </button>
                  {i < STEPS.length - 2 && (
                    <div style={{ flex: 1, height: 1, background: step > s.id ? 'var(--primary)' : 'var(--border)', minWidth: 16, maxWidth: 40, margin: '0 4px' }} />
                  )}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                {/* STEP 1: Select Restaurant */}
                {step === 1 && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 8 }}>Choose a restaurant</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Both restaurants are open and accepting orders.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 700 }}>
                      {restaurants.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => { setSelectedRestaurant(r.id); }}
                          style={{
                            textAlign: 'left', background: 'var(--surface)', borderRadius: 'var(--radius-xl)',
                            border: `2px solid ${selectedRestaurant === r.id ? 'var(--primary)' : 'var(--border)'}`,
                            overflow: 'hidden', transition: 'all 0.2s', cursor: 'pointer',
                          }}
                        >
                          <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
                            <img src={r.coverImage} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=70'; }}
                            />
                            {selectedRestaurant === r.id && (
                              <div style={{ position: 'absolute', top: 12, right: 12, background: 'var(--primary)', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Check size={14} color="#fff" />
                              </div>
                            )}
                          </div>
                          <div style={{ padding: '16px 20px' }}>
                            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 4 }}>{r.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                              <MapPin size={12} /> {r.location}
                            </div>
                            <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-secondary)' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Star size={13} fill="var(--secondary)" color="var(--secondary)" /> {r.rating}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Clock size={13} /> {r.deliveryTime}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div style={{ marginTop: 32 }}>
                      <button
                        className="btn btn-primary"
                        onClick={next}
                        disabled={!selectedRestaurant}
                        style={{ opacity: selectedRestaurant ? 1 : 0.5 }}
                      >
                        Continue to Menu <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Menu */}
                {step === 2 && (
                  <div>
                    <button onClick={back} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                      <ArrowLeft size={15} /> Back
                    </button>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 8 }}>
                      {restaurants.find((r) => r.id === selectedRestaurant)?.name}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Add items to your cart to continue.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
                      {restaurantItems.map((item) => <FoodCard key={item.id} item={item} />)}
                    </div>

                    {cart.items.length > 0 && (
                      <div style={{ marginTop: 40, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 15 }}>{cart.items.reduce((s, i) => s + i.quantity, 0)} items · ₹{subtotal}</div>
                          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>+ ₹{deliveryFee} delivery</div>
                        </div>
                        <button className="btn btn-primary" onClick={next}>
                          Proceed to Address <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 3: Address */}
                {step === 3 && (
                  <div style={{ maxWidth: 560 }}>
                    <button onClick={back} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                      <ArrowLeft size={15} /> Back
                    </button>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 8 }}>Delivery address</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Where should we deliver your order?</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      {[
                        { field: 'name', label: 'Full Name', placeholder: 'Recipient name', colSpan: false },
                        { field: 'phone', label: 'Phone', placeholder: '10-digit mobile', colSpan: false },
                        { field: 'house', label: 'House / Flat No.', placeholder: 'Building, floor, flat', colSpan: true },
                        { field: 'street', label: 'Street', placeholder: 'Street, area', colSpan: true },
                        { field: 'landmark', label: 'Landmark (optional)', placeholder: 'Near what?', colSpan: true },
                        { field: 'city', label: 'City', placeholder: 'e.g. New Delhi', colSpan: false },
                        { field: 'state', label: 'State', placeholder: 'e.g. Delhi', colSpan: false },
                        { field: 'pincode', label: 'Pincode', placeholder: '6-digit', colSpan: false },
                      ].map(({ field, label, placeholder, colSpan }) => (
                        <div key={field} style={{ gridColumn: colSpan ? '1 / -1' : 'auto' }}>
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>{label}</label>
                          <input
                            value={address[field]}
                            onChange={(e) => { setAddress((a) => ({ ...a, [field]: e.target.value })); setAddressErrors((er) => ({ ...er, [field]: '' })); }}
                            placeholder={placeholder}
                            style={{
                              width: '100%', padding: '11px 14px', borderRadius: 10,
                              border: `1.5px solid ${addressErrors[field] ? 'var(--primary)' : 'var(--border)'}`,
                              fontSize: 14, outline: 'none',
                            }}
                          />
                          {addressErrors[field] && <div style={{ color: 'var(--primary)', fontSize: 12, marginTop: 4 }}>{addressErrors[field]}</div>}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 28, display: 'flex', gap: 12 }}>
                      <button className="btn btn-secondary" onClick={back}>Back</button>
                      <button className="btn btn-primary" onClick={handleAddressNext}>
                        Choose Delivery Time <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: Delivery time */}
                {step === 4 && (
                  <div style={{ maxWidth: 500 }}>
                    <button onClick={back} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                      <ArrowLeft size={15} /> Back
                    </button>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 8 }}>Delivery time</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>When would you like your order?</p>
                    <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
                      {[
                        { id: 'asap', label: 'As soon as possible', desc: 'Estimated 30–40 min', icon: '⚡' },
                        { id: 'schedule', label: 'Schedule delivery', desc: 'Pick a date & time', icon: '📅' },
                      ].map((o) => (
                        <button
                          key={o.id}
                          onClick={() => setDeliveryOption(o.id)}
                          style={{
                            flex: 1, padding: '20px 16px', borderRadius: 'var(--radius-xl)', textAlign: 'left',
                            border: `2px solid ${deliveryOption === o.id ? 'var(--primary)' : 'var(--border)'}`,
                            background: deliveryOption === o.id ? 'var(--primary-light)' : 'var(--surface)',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ fontSize: 24, marginBottom: 8 }}>{o.icon}</div>
                          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{o.label}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{o.desc}</div>
                        </button>
                      ))}
                    </div>
                    {deliveryOption === 'schedule' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 24 }}>
                        <div style={{ marginBottom: 16 }}>
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Delivery Date</label>
                          <select value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)}
                            style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid var(--border)', fontSize: 14, background: 'var(--surface)' }}
                          >
                            <option value="">Select a date</option>
                            {dateOptions.map((d) => (
                              <option key={d} value={d}>{new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Time Slot</label>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {TIME_SLOTS.map((t) => (
                              <button
                                key={t}
                                onClick={() => setScheduledTime(t)}
                                style={{
                                  padding: '8px 16px', borderRadius: 'var(--radius-pill)', fontSize: 13, fontWeight: 500,
                                  background: scheduledTime === t ? 'var(--primary)' : 'var(--surface)',
                                  color: scheduledTime === t ? '#fff' : 'var(--text-secondary)',
                                  border: scheduledTime === t ? 'none' : '1.5px solid var(--border)',
                                  transition: 'all 0.15s',
                                }}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                    <div style={{ display: 'flex', gap: 12 }}>
                      <button className="btn btn-secondary" onClick={back}>Back</button>
                      <button className="btn btn-primary" onClick={handleDeliveryNext}>
                        Choose Payment <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 5: Payment */}
                {step === 5 && (
                  <div style={{ maxWidth: 500 }}>
                    <button onClick={back} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                      <ArrowLeft size={15} /> Back
                    </button>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 8 }}>Payment</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>All transactions are simulated. No real payment is processed.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                      {paymentMethods.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setPaymentMethod(p.id)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px',
                            borderRadius: 'var(--radius-xl)', textAlign: 'left',
                            border: `2px solid ${paymentMethod === p.id ? 'var(--primary)' : 'var(--border)'}`,
                            background: paymentMethod === p.id ? 'var(--primary-light)' : 'var(--surface)',
                            transition: 'all 0.2s',
                          }}
                        >
                          <span style={{ fontSize: 28 }}>{p.icon}</span>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 15 }}>{p.label}</div>
                            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{p.desc}</div>
                          </div>
                          {paymentMethod === p.id && (
                            <div style={{ marginLeft: 'auto', background: 'var(--primary)', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Check size={12} color="#fff" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Coupon */}
                    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '20px 24px', marginBottom: 28 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Have a coupon?</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <input
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                          placeholder="Enter code"
                          disabled={couponApplied}
                          style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: '1.5px solid var(--border)', fontSize: 14, letterSpacing: '0.08em', fontWeight: 600 }}
                        />
                        <button
                          className={couponApplied ? 'btn btn-secondary btn-sm' : 'btn btn-ghost btn-sm'}
                          onClick={() => {
                            if (couponApplied) { setCouponApplied(false); setCoupon(''); return; }
                            const valid = ['WEEKEND25', 'FRIDAY49', 'FIRST100', 'BIRYANIPAIR', 'LUNCH20', 'SWEETDEAL', 'ROYAL30', 'STUDENT75'];
                            if (valid.includes(coupon)) {
                              setCouponApplied(true);
                              addToast(`Coupon ${coupon} applied!`, 'success');
                            } else {
                              addToast('Invalid coupon code.', 'error');
                            }
                          }}
                        >
                          {couponApplied ? 'Remove' : 'Apply'}
                        </button>
                      </div>
                      {couponApplied && <div style={{ marginTop: 8, fontSize: 13, color: '#27AE60' }}>✓ Coupon applied</div>}
                    </div>

                    {/* Order total */}
                    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '20px 24px', marginBottom: 24 }}>
                      {[
                        { label: 'Subtotal', value: `₹${subtotal}` },
                        { label: 'Delivery fee', value: `₹${deliveryFee}` },
                        ...(discount > 0 ? [{ label: 'Loyalty discount', value: `− ₹${discount}`, green: true }] : []),
                        { label: 'Total', value: `₹${total}`, bold: true },
                      ].map(({ label, value, bold, green }) => (
                        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: bold ? 16 : 14, fontWeight: bold ? 700 : 400, color: green ? '#27AE60' : 'var(--text-primary)', padding: bold ? '10px 0 0' : '5px 0', borderTop: bold ? '1px solid var(--border)' : 'none', marginTop: bold ? 8 : 0 }}>
                          <span style={{ color: bold ? 'var(--text-primary)' : green ? '#27AE60' : 'var(--text-secondary)' }}>{label}</span>
                          <span>{value}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: 12 }}>
                      <button className="btn btn-secondary" onClick={back}>Back</button>
                      <button className="btn btn-primary" onClick={handlePlaceOrder} style={{ flex: 1, padding: '14px' }}>
                        Place Order · ₹{total}
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}
