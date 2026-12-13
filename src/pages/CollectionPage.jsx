import CategoryListingView from '../components/products/CategoryListingView';
import {
  getProductsByIds,
  NEW_ARRIVALS_IDS,
  PRODUCTS,
  TSHIRTS_SECTION_IDS,
  YEAR_END_SALE_IDS,
} from '../data/products';

const COLLECTION_CONFIG = {
  'year-end-sale': {
    title: 'YEAR END SALE 2026',
    ids: YEAR_END_SALE_IDS,
  },
  'new-arrivals': {
    title: 'New Arrivals',
    ids: NEW_ARRIVALS_IDS,
  },
  't-shirts': {
    title: 'T-Shirts',
    ids: TSHIRTS_SECTION_IDS,
  },
};

export default function CollectionPage({ collectionKey, onQuickView }) {
  const config = COLLECTION_CONFIG[collectionKey];
  const items = config ? getProductsByIds(config.ids) : PRODUCTS;
  const title = config ? config.title : 'All Products';

  return <CategoryListingView title={title} products={items} onQuickView={onQuickView} />;
}
