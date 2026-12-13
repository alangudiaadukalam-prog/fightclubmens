import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { PRICE_RANGES } from '../../utils/productFilters';

const ALL_SIZES = ['S', 'M', 'L'];

export default function FilterSidebar({
  filters,
  onChangeFilters,
  onResetFilters,
  isMobileOpen,
}) {
  const [openGroups, setOpenGroups] = useState({
    stock: false,
    size: false,
    price: false,
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSize = (sz) => {
    const exists = filters.sizes.includes(sz);
    const nextSizes = exists
      ? filters.sizes.filter((s) => s !== sz)
      : [...filters.sizes, sz];
    onChangeFilters({ ...filters, sizes: nextSizes });
  };

  const togglePriceRange = (rangeId) => {
    const exists = filters.priceRanges.includes(rangeId);
    const nextRanges = exists
      ? filters.priceRanges.filter((id) => id !== rangeId)
      : [...filters.priceRanges, rangeId];
    onChangeFilters({ ...filters, priceRanges: nextRanges });
  };

  const hasActiveFilters =
    filters.stockStatus !== 'all' ||
    filters.sizes.length > 0 ||
    filters.priceRanges.length > 0;

  return (
    <aside
      className={`filter-sidebar ${isMobileOpen ? 'is-open-mobile' : ''}`}
      aria-label="Product Filters"
    >
      <div className="filter-sidebar-header">
        <div className="filter-sidebar-title">
          <Filter size={16} strokeWidth={1.8} />
          <span>Filters</span>
        </div>

        {hasActiveFilters && (
          <button type="button" className="filter-clear-btn" onClick={onResetFilters}>
            Clear all
          </button>
        )}
      </div>

      {/* Stock Status */}
      <div className="filter-group">
        <button
          type="button"
          className="filter-group-trigger"
          aria-expanded={openGroups.stock}
          onClick={() => toggleGroup('stock')}
        >
          {openGroups.stock ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          <span>Stock Status</span>
        </button>

        {openGroups.stock && (
          <div className="filter-group-body">
            <label className="filter-check-row">
              <input
                type="radio"
                name="stockStatus"
                checked={filters.stockStatus === 'all'}
                onChange={() => onChangeFilters({ ...filters, stockStatus: 'all' })}
              />
              <span>All Items</span>
            </label>
            <label className="filter-check-row">
              <input
                type="radio"
                name="stockStatus"
                checked={filters.stockStatus === 'in-stock'}
                onChange={() => onChangeFilters({ ...filters, stockStatus: 'in-stock' })}
              />
              <span>In Stock</span>
            </label>
          </div>
        )}
      </div>

      {/* Size */}
      <div className="filter-group">
        <button
          type="button"
          className="filter-group-trigger"
          aria-expanded={openGroups.size}
          onClick={() => toggleGroup('size')}
        >
          {openGroups.size ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          <span>Size</span>
        </button>

        {openGroups.size && (
          <div className="filter-group-body">
            <div className="filter-size-pills">
              {ALL_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`filter-size-pill ${filters.sizes.includes(sz) ? 'active' : ''}`}
                  onClick={() => toggleSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price range */}
      <div className="filter-group">
        <button
          type="button"
          className="filter-group-trigger"
          aria-expanded={openGroups.price}
          onClick={() => toggleGroup('price')}
        >
          {openGroups.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          <span>Price range</span>
        </button>

        {openGroups.price && (
          <div className="filter-group-body">
            {PRICE_RANGES.map((range) => (
              <label key={range.id} className="filter-check-row">
                <input
                  type="checkbox"
                  checked={filters.priceRanges.includes(range.id)}
                  onChange={() => togglePriceRange(range.id)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
