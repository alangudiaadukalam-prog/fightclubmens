import { Link } from 'react-router-dom';
import { User, Heart, ShoppingCart, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatters';
import { BRAND_CONFIG } from '../data/categories';

export default function Account() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem('fightclub_orders_v1') || '[]');
  } catch {
    orders = [];
  }

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Account</span>
        </nav>

        <h1 className="page-title">Customer Account</h1>

        <div className="form-grid-3" style={{ marginBottom: '32px' }}>
          <Link to="/cart" className="cart-summary-card" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <ShoppingCart size={24} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '18px' }}>{cartCount}</div>
              <div style={{ fontSize: '13.5px', color: '#666666' }}>Items in Cart</div>
            </div>
          </Link>

          <Link to="/wishlist" className="cart-summary-card" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Heart size={24} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '18px' }}>{wishlistCount}</div>
              <div style={{ fontSize: '13.5px', color: '#666666' }}>Saved in Wishlist</div>
            </div>
          </Link>

          <div className="cart-summary-card" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Package size={24} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '18px' }}>{orders.length}</div>
              <div style={{ fontSize: '13.5px', color: '#666666' }}>Demo Orders Placed</div>
            </div>
          </div>
        </div>

        <div className="cart-summary-card" style={{ background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <User size={20} />
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Recent Demo Orders</h2>
          </div>

          {orders.length === 0 ? (
            <p style={{ fontSize: '14px', color: '#666666' }}>
              No demo orders placed yet. Need help? Call{' '}
              <a href={BRAND_CONFIG.phoneHref} style={{ color: '#d91408', fontWeight: 600 }}>
                {BRAND_CONFIG.phone}
              </a>{' '}
              or write to{' '}
              <a href={BRAND_CONFIG.emailHref} style={{ color: '#d91408', fontWeight: 600 }}>
                {BRAND_CONFIG.email}
              </a>
              .
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {orders.map((ord) => (
                <div
                  key={ord.orderNumber}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #efefef',
                    fontSize: '14px',
                  }}
                >
                  <div>
                    <strong>#{ord.orderNumber}</strong> &mdash; {ord.customer.name}
                  </div>
                  <div style={{ fontWeight: 700 }}>{formatPrice(ord.totalAmount)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
