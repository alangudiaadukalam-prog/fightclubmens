import { SlidersHorizontal } from 'lucide-react';
import { SORT_OPTIONS } from '../../utils/productFilters';

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="sort-dropdown-wrap">
      <label htmlFor="category-sort-select" className="sort-dropdown-label">
        <SlidersHorizontal size={15} strokeWidth={1.8} />
        <span>Sort by</span>
      </label>

      <select
        id="category-sort-select"
        className="sort-dropdown-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
