import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/products/ProductCard';

export default function Wishlist({ onQuickView }) {
  const { wishlistIds } = useWishlist();
  const savedProducts = PRODUCTS.filter((item) => wishlistIds.includes(item.id));

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Wishlist</span>
        </nav>

        <h1 className="page-title">Wishlist ({savedProducts.length})</h1>

        {savedProducts.length === 0 ? (
          <div className="empty-state-box">
            <Heart size={42} color="#a0a0a0" style={{ margin: '0 auto 16px' }} />
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart icon on any item to save your favourites for later.</p>
            <Link to="/shirts" className="btn btn-dark">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="category-product-grid">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                variant="boxed"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
