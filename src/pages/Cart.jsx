import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import QuantitySelector from '../components/common/QuantitySelector';

export default function Cart() {
  const { items, cartCount, subtotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Cart</span>
        </nav>

        <h1 className="page-title">Shopping Cart ({cartCount})</h1>

        {items.length === 0 ? (
          <div className="empty-state-box">
            <ShoppingBag size={44} color="#a0a0a0" style={{ margin: '0 auto 16px' }} />
            <h2>Your shopping cart is empty</h2>
            <p>Browse our latest shirts, pants, and t-shirts to add items to your cart.</p>
            <Link to="/shirts" className="btn btn-dark">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="cart-item-card">
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                  </Link>

                  <div>
                    <Link to={`/product/${item.id}`} className="cart-item-title">
                      {item.name}
                    </Link>
                    <div className="cart-item-meta">
                      Size: <strong>{item.size}</strong> &middot; Unit price:{' '}
                      {formatPrice(item.price)}
                    </div>

                    <QuantitySelector
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, item.size, qty)}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                    <span style={{ fontWeight: 700, fontSize: '17px' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '7px 12px', fontSize: '12.5px' }}
                      onClick={() => removeFromCart(item.id, item.size)}
                    >
                      <Trash2 size={14} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary-card">
              <h2 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '18px' }}>
                Order Summary
              </h2>

              <div className="summary-row">
                <span>Items ({cartCount})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="summary-row">
                <span>Demo Checkout</span>
                <span style={{ color: '#1f6b3b', fontWeight: 500 }}>Simulation Mode</span>
              </div>

              <div className="summary-row summary-row--total">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <button
                type="button"
                className="btn btn-dark"
                style={{ width: '100%', marginTop: '18px', height: '46px' }}
                onClick={() => navigate('/checkout')}
              >
                Proceed to Demo Checkout
              </button>

              <Link
                to="/shirts"
                className="btn btn-outline"
                style={{ width: '100%', marginTop: '10px', height: '44px' }}
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
