import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import QuantitySelector from '../common/QuantitySelector';

export default function CartDrawer() {
  const {
    items,
    cartCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const navigate = useNavigate();

  useBodyScrollLock(isDrawerOpen);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={closeDrawer}
    >
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <h2>Shopping Cart ({cartCount})</h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Close cart drawer"
            onClick={closeDrawer}
          >
            <X size={21} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', padding: '24px 8px' }}>
              <ShoppingBag size={42} color="#b5b5b5" style={{ margin: '0 auto 14px' }} />
              <p style={{ fontWeight: 600, marginBottom: '6px' }}>Your cart is empty</p>
              <p style={{ fontSize: '13.5px', color: '#666666', marginBottom: '20px' }}>
                Explore FIGHTCLUB CLOTHING shirts, pants, and t-shirts.
              </p>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  closeDrawer();
                  navigate('/shirts');
                }}
              >
                Browse Collection
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="drawer-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <div className="drawer-item-top">
                    <Link to={`/product/${item.id}`} onClick={closeDrawer}>
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id, item.size)}
                      style={{ color: '#888888' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="drawer-item-size">Size: {item.size}</div>

                  <div className="drawer-item-bottom">
                    <QuantitySelector
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, item.size, qty)}
                    />
                    <span style={{ fontWeight: 700, fontSize: '14.5px' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-row" style={{ fontWeight: 700, fontSize: '16px' }}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
              <button
                type="button"
                className="btn btn-dark"
                style={{ width: '100%' }}
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
              >
                Proceed to Checkout
              </button>

              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%' }}
                onClick={() => {
                  closeDrawer();
                  navigate('/cart');
                }}
              >
                View Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
