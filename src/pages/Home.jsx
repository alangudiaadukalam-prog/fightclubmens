import HeroBanner from '../components/home/HeroBanner';
import CategoryCards from '../components/home/CategoryCards';
import ProductCarousel from '../components/products/ProductCarousel';
import {
  getProductsByIds,
  NEW_ARRIVALS_IDS,
  TSHIRTS_SECTION_IDS,
  YEAR_END_SALE_IDS,
} from '../data/products';

export default function Home({ onQuickView }) {
  const yearEndSaleProducts = getProductsByIds(YEAR_END_SALE_IDS);
  const newArrivalsProducts = getProductsByIds(NEW_ARRIVALS_IDS);
  const tshirtsProducts = getProductsByIds(TSHIRTS_SECTION_IDS);

  return (
    <>
      <HeroBanner />
      <CategoryCards />

      <ProductCarousel
        title="YEAR END SALE 2026"
        products={yearEndSaleProducts}
        viewAllPath="/collections/year-end-sale"
        onQuickView={onQuickView}
      />

      <ProductCarousel
        title="New Arrivals"
        products={newArrivalsProducts}
        viewAllPath="/collections/new-arrivals"
        onQuickView={onQuickView}
      />

      <ProductCarousel
        title="T-Shirts"
        products={tshirtsProducts}
        viewAllPath="/t-shirts"
        onQuickView={onQuickView}
      />
    </>
  );
}
