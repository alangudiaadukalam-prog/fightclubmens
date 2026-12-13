import CategoryListingView from '../components/products/CategoryListingView';
import { PRODUCTS } from '../data/products';

export default function Pants({ onQuickView }) {
  const pants = PRODUCTS.filter((item) => item.categorySlug === 'pants');
  return <CategoryListingView title="Pants" products={pants} onQuickView={onQuickView} />;
}
