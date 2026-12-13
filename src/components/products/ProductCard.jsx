import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';
import { useWishlist } from '../../context/WishlistContext';

export default function ProductCard({ product, onQuickView, variant = 'plain' }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className={`product-card ${variant === 'boxed' ? 'product-card--boxed' : ''}`}>
      <div className="product-card-media-wrap">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          className={`product-card-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={16} strokeWidth={1.8} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {variant !== 'boxed' && (
          <button
            type="button"
            className="product-card-mobile-qv-fab"
            aria-label={`Quick view ${product.name}`}
            onClick={() => onQuickView(product)}
          >
            <Eye size={15} strokeWidth={1.9} />
          </button>
        )}
      </div>

      <div className="product-card-body">
        <Link to={`/product/${product.id}`} className="product-card-title" title={product.name}>
          {product.name}
        </Link>

        <div className="product-card-prices">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="price-original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="product-quickview-slot">
          <button
            type="button"
            className="quick-view-trigger-btn"
            onClick={() => onQuickView(product)}
          >
            <Eye size={16} strokeWidth={1.9} />
            <span>Quick View</span>
          </button>
        </div>
      </div>
    </article>
  );
}
