import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import FilterSidebar from './FilterSidebar';
import SortDropdown from './SortDropdown';
import ProductCard from './ProductCard';
import { filterAndSortProducts } from '../../utils/productFilters';

const INITIAL_FILTERS = {
  stockStatus: 'all',
  sizes: [],
  priceRanges: [],
};

export default function CategoryListingView({ title, products, onQuickView }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState('recent');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, filters, sortBy),
    [products, filters, sortBy]
  );

  const resetFilters = () => setFilters(INITIAL_FILTERS);

  return (
    <section className="category-page">
      <div className="category-container">
        <div className="category-header-wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>&gt;</span>
            <span className="breadcrumb-current">{title}</span>
          </nav>

          <div className="category-top-bar">
            <h1 className="category-heading">{title}</h1>

            <div className="category-controls-right">
              <button
                type="button"
                className="mobile-filter-toggle"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
              >
                <Filter size={15} />
                <span>Filters</span>
              </button>

              <SortDropdown value={sortBy} onChange={setSortBy} />
            </div>
          </div>
        </div>

        <div className="category-layout">
          <FilterSidebar
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={resetFilters}
            isMobileOpen={mobileFiltersOpen}
          />

          <div className="category-grid-pane">
            {visibleProducts.length === 0 ? (
              <div className="empty-state-box">
                <h2>No products match your filters</h2>
                <p>Try resetting one or more active filters to view available items.</p>
                <button type="button" className="btn btn-dark" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="category-product-grid">
                {visibleProducts.map((product) => (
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
        </div>
      </div>
    </section>
  );
}
