import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { searchProducts } from '../../utils/productFilters';
import { formatPrice } from '../../utils/formatters';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matches = searchProducts(PRODUCTS, query);

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="search-overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search Products"
      onClick={onClose}
    >
      <div className="search-overlay-card" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="search-overlay-bar">
          <Search size={19} color="#666666" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shirts, pants, t-shirts..."
            aria-label="Search products by name"
          />
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </form>

        {query.trim() === '' ? (
          <div style={{ padding: '20px 4px 6px', fontSize: '13.5px', color: '#666666' }}>
            Start typing to search FIGHTCLUB CLOTHING products (for example: Amber, Printed shirt, Croc jacket, Linen pants).
          </div>
        ) : matches.length === 0 ? (
          <div style={{ padding: '24px 4px 8px', textAlign: 'center', color: '#666666' }}>
            No matching products found for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <>
            <div className="search-overlay-results">
              {matches.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="search-mini-card"
                  onClick={onClose}
                >
                  <img src={item.image} alt={item.name} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>{item.name}</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, marginTop: '3px' }}>
                      {formatPrice(item.price)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: '16px', textAlign: 'right' }}>
              <button type="button" className="btn btn-dark" onClick={handleSubmit}>
                View All Results ({matches.length})
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
