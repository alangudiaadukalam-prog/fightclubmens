import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import QuickViewModal from './components/products/QuickViewModal';
import CartDrawer from './components/cart/CartDrawer';
import Toast from './components/common/Toast';

import Home from './pages/Home';
import Shirts from './pages/Shirts';
import Pants from './pages/Pants';
import Tshirts from './pages/Tshirts';
import CollectionPage from './pages/CollectionPage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import Search from './pages/Search';
import OrderSuccess from './pages/OrderSuccess';
import Account from './pages/Account';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    window.clearTimeout(window.__fcToastTimer);
    window.__fcToastTimer = window.setTimeout(() => {
      setToastMsg('');
    }, 2600);
  };

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home onQuickView={setQuickViewProduct} />} />
          <Route path="/shirts" element={<Shirts onQuickView={setQuickViewProduct} />} />
          <Route path="/pants" element={<Pants onQuickView={setQuickViewProduct} />} />
          <Route path="/t-shirts" element={<Tshirts onQuickView={setQuickViewProduct} />} />
          <Route
            path="/collections/year-end-sale"
            element={
              <CollectionPage collectionKey="year-end-sale" onQuickView={setQuickViewProduct} />
            }
          />
          <Route
            path="/collections/new-arrivals"
            element={
              <CollectionPage collectionKey="new-arrivals" onQuickView={setQuickViewProduct} />
            }
          />
          <Route path="/product/:id" element={<ProductDetails onNotify={showToast} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist onQuickView={setQuickViewProduct} />} />
          <Route path="/search" element={<Search onQuickView={setQuickViewProduct} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/account" element={<Account />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Home onQuickView={setQuickViewProduct} />} />
        </Routes>
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onNotify={showToast}
      />

      <CartDrawer />
      <Toast message={toastMsg} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <AppShell />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
