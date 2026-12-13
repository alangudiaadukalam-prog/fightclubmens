import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductCarousel({ title, products, viewAllPath, onQuickView }) {
  const [startIndex, setStartIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const visibleCount = 4;
  const maxStart = Math.max(0, products.length - visibleCount);

  useEffect(() => {
    if (startIndex > maxStart) {
      setStartIndex(maxStart);
    }
  }, [maxStart, startIndex]);

  const visibleProducts = isMobile
    ? products
    : products.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="collection-section">
      <div className="container">
        <div className="collection-header-row">
          <h2 className="collection-heading">{title}</h2>

          <Link to={viewAllPath} className="collection-mobile-viewall">
            <span>View all</span>
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>

        <div className="carousel-shell">
          <button
            type="button"
            className="carousel-arrow-btn carousel-arrow-prev"
            aria-label={`Previous ${title} products`}
            disabled={startIndex <= 0}
            onClick={() => setStartIndex((prev) => Math.max(0, prev - 1))}
          >
            <ChevronLeft size={20} strokeWidth={1.8} />
          </button>

          <div className="carousel-track">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                variant="plain"
              />
            ))}
          </div>

          <button
            type="button"
            className="carousel-arrow-btn carousel-arrow-next"
            aria-label={`Next ${title} products`}
            disabled={startIndex >= maxStart}
            onClick={() => setStartIndex((prev) => Math.min(maxStart, prev + 1))}
          >
            <ChevronRight size={20} strokeWidth={1.8} />
          </button>
        </div>

        <div className="collection-footer-cta">
          <Link to={viewAllPath} className="view-all-btn">
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
