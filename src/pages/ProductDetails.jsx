import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Heart, Share2, ShoppingBag } from 'lucide-react';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductGallery from '../components/products/ProductGallery';
import QuantitySelector from '../components/common/QuantitySelector';

const CATEGORY_ROUTE_MAP = {
  shirts: '/shirts',
  pants: '/pants',
  't-shirts': '/t-shirts',
};

export default function ProductDetails({ onNotify }) {
  const { id } = useParams();
  const product = getProductById(id);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedSize(product.sizes?.[0] || 'S');
      setQuantity(1);
      setDetailsOpen(true);
    }
  }, [id, product]);

  if (!product) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state-box">
            <h2>Product not found</h2>
            <p>The item you requested is unavailable or does not exist.</p>
            <Link to="/" className="btn btn-dark">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const categoryPath = CATEGORY_ROUTE_MAP[product.categorySlug] || '/';

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity, true);
    onNotify?.(`${product.name} (${selectedSize}) added to cart`);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity, false);
    navigate('/checkout');
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      onNotify?.('Product link copied to clipboard');
    } catch {
      onNotify?.('Share link ready in browser address bar');
    }
  };

  return (
    <section className="pdp-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to={categoryPath}>{product.category}</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="pdp-grid">
          <ProductGallery
            images={product.gallery}
            productName={product.name}
            onShare={handleShare}
          />

          <div className="pdp-details-col">
            <div className="pdp-info-top">
              {product.isNewArrival && <span className="pdp-tag-pill">New Arrival</span>}

              <div className="pdp-top-icons">
                <button
                  type="button"
                  className="pdp-icon-circle pdp-desktop-share-btn"
                  aria-label="Share product"
                  onClick={handleShare}
                >
                  <Share2 size={19} strokeWidth={1.7} />
                </button>

                <button
                  type="button"
                  className={`pdp-icon-circle ${wishlisted ? 'is-active' : ''}`}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart size={20} strokeWidth={1.7} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-description">{product.description}</p>

            <div className="pdp-price-row">
              <span className="pdp-price-current">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="pdp-price-original">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <div className="pdp-stock-badge">{product.stockLabel}</div>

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

            <div className="pdp-actions">
              <button type="button" className="pdp-action-btn" onClick={handleAddToCart}>
                <ShoppingBag size={18} strokeWidth={1.8} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className="pdp-action-btn pdp-action-btn--buy"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>

            <div className="pdp-info-block">
              <h2 className="pdp-info-heading">Product Information</h2>

              <button
                type="button"
                className="pdp-accordion-trigger"
                aria-expanded={detailsOpen}
                onClick={() => setDetailsOpen((prev) => !prev)}
              >
                <span className="pdp-accordion-title">
                  <ShoppingBag size={18} strokeWidth={1.6} />
                  <span>Product Details</span>
                </span>
                {detailsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {detailsOpen && (
                <ul className="pdp-details-list">
                  {product.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
