import CategoryListingView from '../components/products/CategoryListingView';
import { PRODUCTS } from '../data/products';

export default function Tshirts({ onQuickView }) {
  const tshirts = PRODUCTS.filter((item) => item.categorySlug === 't-shirts');
  return <CategoryListingView title="T-Shirts" products={tshirts} onQuickView={onQuickView} />;
}
