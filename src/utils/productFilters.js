export const SORT_OPTIONS = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Popularity' },
];

export const PRICE_RANGES = [
  { id: 'under-800', label: 'Under Rs.800', min: 0, max: 799 },
  { id: '800-1000', label: 'Rs.800 - Rs.1,000', min: 800, max: 1000 },
  { id: '1000-2000', label: 'Rs.1,000 - Rs.2,000', min: 1001, max: 2000 },
];

export function filterAndSortProducts(items, filters, sortBy) {
  const filtered = items.filter((product) => {
    if (filters.stockStatus === 'in-stock' && !product.inStock) {
      return false;
    }
    if (filters.stockStatus === 'out-of-stock' && product.inStock) {
      return false;
    }
    if (filters.sizes.length > 0) {
      const hasMatch = filters.sizes.some((sz) => product.sizes.includes(sz));
      if (!hasMatch) return false;
    }
    if (filters.priceRanges.length > 0) {
      const matchesRange = filters.priceRanges.some((rangeId) => {
        const range = PRICE_RANGES.find((r) => r.id === rangeId);
        if (!range) return false;
        return product.price >= range.min && product.price <= range.max;
      });
      if (!matchesRange) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'popularity':
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    case 'recent':
    default:
      sorted.sort((a, b) => a.recentRank - b.recentRank);
      break;
  }
  return sorted;
}

export function searchProducts(items, query) {
  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) return [];
  return items.filter(
    (product) =>
      product.name.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized)
  );
}
