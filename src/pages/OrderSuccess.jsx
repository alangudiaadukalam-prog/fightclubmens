import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function OrderSuccess() {
  const { state } = useLocation();
  let order = state?.order;

  if (!order) {
    try {
      const saved = JSON.parse(localStorage.getItem('fightclub_orders_v1') || '[]');
      order = saved[0] || null;
    } catch {
      order = null;
    }
  }

  if (!order) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state-box">
            <h2>No recent demo order found</h2>
            <p>Place a demo order from your cart to view order confirmation details.</p>
            <Link to="/" className="btn btn-dark">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div
          className="cart-summary-card"
          style={{ maxWidth: '680px', margin: '0 auto', background: '#ffffff' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '26px' }}>
            <CheckCircle2 size={54} color="#1f6b3b" style={{ margin: '0 auto 14px' }} />
            <h1 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '8px' }}>
              Demo Order Confirmed
            </h1>
            <p style={{ color: '#555555', fontSize: '14.5px' }}>
              Thank you for shopping with <strong>FIGHTCLUB CLOTHING</strong>.
            </p>
            <div
              style={{
                display: 'inline-block',
                marginTop: '14px',
                padding: '8px 18px',
                borderRadius: '999px',
                background: 'rgba(241, 19, 6, 0.08)',
                color: '#d91408',
                fontWeight: 700,
                fontSize: '15px',
              }}
            >
              Demo Order #{order.orderNumber}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #eeeeee', paddingTop: '18px', marginBottom: '18px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
              Delivery Details
            </h2>
            <p style={{ fontSize: '14px', color: '#333333', lineHeight: 1.6 }}>
              <strong>{order.customer.name}</strong>
              <br />
              {order.customer.address}
              <br />
              {order.customer.city}, {order.customer.state} - {order.customer.pincode}
              <br />
              Phone: {order.customer.phone} &middot; Email: {order.customer.email}
            </p>
          </div>

          <div style={{ borderTop: '1px solid #eeeeee', paddingTop: '18px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>
              Items Ordered
            </h2>
            {order.items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="summary-row">
                <span>
                  {item.name} ({item.size}) &times; {item.quantity}
                </span>
                <span style={{ fontWeight: 600 }}>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="summary-row summary-row--total">
              <span>Total Paid (Demo)</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link to="/" className="btn btn-dark">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
