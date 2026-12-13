import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, generateDemoOrderNumber } from '../utils/formatters';

const ORDERS_STORAGE_KEY = 'fightclub_orders_v1';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Customer name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) {
      nextErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!form.address.trim()) nextErrors.address = 'Delivery address is required';
    if (!form.city.trim()) nextErrors.city = 'City is required';
    if (!form.state.trim()) nextErrors.state = 'State is required';
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0 || !validate()) return;
    setSubmitting(true);

    const payload = {
      customer: { ...form },
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      })),
      totalAmount: subtotal,
      createdAt: new Date().toISOString(),
    };

    let orderNumber = generateDemoOrderNumber();

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.orderNumber) {
          orderNumber = data.orderNumber;
        }
      }
    } catch {
      // Frontend-first demo mode continues seamlessly if Express backend is offline
    }

    const orderRecord = { ...payload, orderNumber };
    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([orderRecord, ...existing]));
    } catch {
      // Ignore storage failures
    }

    clearCart();
    setSubmitting(false);
    navigate('/order-success', { state: { order: orderRecord } });
  };

  if (items.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state-box">
            <h2>No items to checkout</h2>
            <p>Add items to your cart before proceeding to demo checkout.</p>
            <Link to="/shirts" className="btn btn-dark">
              Shop Collection
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <Link to="/cart">Cart</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Checkout</span>
        </nav>

        <h1 className="page-title">Demo Checkout</h1>

        <div className="cart-layout">
          <form onSubmit={handleSubmit} className="checkout-form" noValidate>
            <div className="form-field">
              <label htmlFor="checkout-name">Customer Name *</label>
              <input
                id="checkout-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="checkout-email">Email *</label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-phone">Phone *</label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="checkout-address">Delivery Address *</label>
              <textarea
                id="checkout-address"
                name="address"
                rows="3"
                value={form.address}
                onChange={handleChange}
                placeholder="House / Flat no., Street, Landmark"
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className="form-grid-3">
              <div className="form-field">
                <label htmlFor="checkout-city">City *</label>
                <input
                  id="checkout-city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-state">State *</label>
                <input
                  id="checkout-state"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                />
                {errors.state && <span className="form-error">{errors.state}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-pincode">Pincode *</label>
                <input
                  id="checkout-pincode"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit pincode"
                />
                {errors.pincode && <span className="form-error">{errors.pincode}</span>}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-dark"
              style={{ height: '48px', fontSize: '15px', marginTop: '6px' }}
              disabled={submitting}
            >
              {submitting ? 'Processing Demo Order...' : 'Place Demo Order'}
            </button>
          </form>

          <aside className="cart-summary-card">
            <h2 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '16px' }}>
              Order Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '13.5px' }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: '#666666' }}>
                      Size: {item.size} &times; {item.quantity}
                    </div>
                  </div>
                  <span style={{ fontWeight: 600 }}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-row summary-row--total">
              <span>Total Amount</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <p style={{ fontSize: '12.5px', color: '#666666', marginTop: '12px' }}>
              This is a client demonstration checkout. No real payment is charged.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
