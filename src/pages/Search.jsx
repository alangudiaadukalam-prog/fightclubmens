import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { searchProducts } from '../utils/productFilters';
import ProductCard from '../components/products/ProductCard';

export default function Search({ onQuickView }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const trimmed = query.trim();
  const results = searchProducts(PRODUCTS, trimmed);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Search</span>
        </nav>

        <h1 className="page-title">Search Products</h1>

        <form onSubmit={handleSubmit} className="search-page-form">
          <input
            type="search"
            className="search-page-input"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              setSearchParams(val.trim() ? { q: val.trim() } : {});
            }}
            placeholder="Search by product name or category..."
            aria-label="Search products"
          />
          <button type="submit" className="btn btn-dark">
            <SearchIcon size={17} />
            <span>Search</span>
          </button>
        </form>

        {!trimmed ? (
          <div className="empty-state-box">
            <h2>Search FIGHTCLUB CLOTHING</h2>
            <p>Enter a keyword such as &ldquo;Printed shirt&rdquo;, &ldquo;Croc jacket&rdquo;, &ldquo;Flannels&rdquo;, &ldquo;Pants&rdquo;, or &ldquo;Tee&rdquo;.</p>
            <Link to="/shirts" className="btn btn-outline">
              Browse All Shirts
            </Link>
          </div>
        ) : results.length === 0 ? (
          <div className="empty-state-box">
            <h2>No results for &ldquo;{trimmed}&rdquo;</h2>
            <p>No matching products were found. Check spelling or try a broader search term.</p>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => {
                setQuery('');
                setSearchParams({});
              }}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <>
            <p className="category-result-meta">
              Found {results.length} {results.length === 1 ? 'product' : 'products'} for &ldquo;{trimmed}&rdquo;
            </p>
            <div className="category-product-grid">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                  variant="boxed"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
