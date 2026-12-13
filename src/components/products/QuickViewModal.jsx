import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import QuantitySelector from '../common/QuantitySelector';

export default function QuickViewModal({ product, onClose, onNotify }) {
  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  useBodyScrollLock(Boolean(product));

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || 'S');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity, true);
    onNotify?.(`${product.name} (${selectedSize}) added to cart`);
    onClose();
  };

  const handleViewDetails = () => {
    const targetId = product.id;
    onClose();
    navigate(`/product/${targetId}`);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div className="quickview-shell" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="quickview-close-outside"
          aria-label="Close Quick View"
          onClick={onClose}
        >
          <X size={24} strokeWidth={2} />
        </button>

        <div className="quickview-card">
          <div className="quickview-media">
            <img src={product.gallery?.[0] || product.image} alt={product.name} />
          </div>

          <div className="quickview-info">
            <div className="quickview-title-row">
              <h2 id="quickview-title" className="quickview-title">
                {product.name}
              </h2>
              <button
                type="button"
                className={`pdp-icon-circle ${wishlisted ? 'is-active' : ''}`}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart size={21} strokeWidth={1.7} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <p className="quickview-desc">{product.description}</p>

            <div className="quickview-price-row">
              <span className="quickview-price-current">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="quickview-price-original">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <hr className="pdp-divider" />

            <div className="size-selector-row">
              <span className="option-label">Size</span>
              <div className="size-pills-group">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-pill-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <hr className="pdp-divider" />

            <div className="quantity-row">
              <span className="option-label" style={{ minWidth: '124px' }}>
                Choose Quantity :
              </span>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>

            <div className="quickview-buttons">
              <button type="button" className="quickview-btn quickview-btn--cart" onClick={handleAddToCart}>
                <ShoppingBag size={17} strokeWidth={1.8} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className="quickview-btn quickview-btn--details"
                onClick={handleViewDetails}
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
