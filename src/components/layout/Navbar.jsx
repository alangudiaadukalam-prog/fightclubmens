import { NavLink, Link } from 'react-router-dom';
import { Search, Heart, User, ShoppingCart } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import BrandLogo from '../common/BrandLogo';

export default function Navbar({ isStuck, onOpenSearch }) {
  const { cartCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <nav className={`navbar-wrapper ${isStuck ? 'is-stuck' : ''}`} aria-label="Main navigation">
      <div className="container navbar-inner">
        <div className="navbar-left-brand">
          <Link to="/" aria-label={BRAND_CONFIG.name}>
            <BrandLogo size="sm" />
          </Link>
        </div>

        <ul className="navbar-links">
          {NAV_LINKS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-sticky-actions" aria-hidden={!isStuck}>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search products"
            tabIndex={isStuck ? 0 : -1}
            onClick={onOpenSearch}
          >
            <Search size={20} strokeWidth={1.6} />
          </button>

          <Link
            to="/wishlist"
            className="header-icon-btn"
            aria-label="Wishlist"
            tabIndex={isStuck ? 0 : -1}
          >
            <Heart size={20} strokeWidth={1.6} />
            {wishlistCount > 0 && <span className="header-badge">{wishlistCount}</span>}
          </Link>

          <Link
            to="/account"
            className="header-icon-btn"
            aria-label="Account"
            tabIndex={isStuck ? 0 : -1}
          >
            <User size={20} strokeWidth={1.6} />
          </Link>

          <button
            type="button"
            className="header-icon-btn"
            aria-label="Shopping Cart"
            tabIndex={isStuck ? 0 : -1}
            onClick={openDrawer}
          >
            <ShoppingCart size={20} strokeWidth={1.6} />
            {cartCount > 0 && <span className="header-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
