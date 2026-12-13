import CategoryListingView from '../components/products/CategoryListingView';
import { PRODUCTS } from '../data/products';

export default function Shirts({ onQuickView }) {
  const shirts = PRODUCTS.filter((item) => item.categorySlug === 'shirts');
  return <CategoryListingView title="Shirts" products={shirts} onQuickView={onQuickView} />;
}
