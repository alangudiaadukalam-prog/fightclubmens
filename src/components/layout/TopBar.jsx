import { Mail, Menu, Phone, Search, Heart, User, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import BrandLogo from '../common/BrandLogo';

export default function TopBar({ onOpenSearch, onOpenMobileMenu }) {
  const { cartCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <div className="top-header-row">
      <div className="container top-header-inner">
        <div className="top-header-left">
          <button
            type="button"
            className="mobile-menu-trigger"
            aria-label="Open menu"
            onClick={onOpenMobileMenu}
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>

          <div className="top-contact-bar">
            <a href={BRAND_CONFIG.emailHref} className="top-contact-link">
              <Mail size={15} strokeWidth={1.6} />
              <span>{BRAND_CONFIG.email}</span>
            </a>
            <span className="top-contact-divider" aria-hidden="true" />
            <a href={BRAND_CONFIG.phoneHref} className="top-contact-link">
              <Phone size={15} strokeWidth={1.6} />
              <span>{BRAND_CONFIG.phone}</span>
            </a>
          </div>
        </div>

        <Link to="/" className="header-logo-link" aria-label={BRAND_CONFIG.name}>
          <BrandLogo size="lg" />
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search products"
            onClick={onOpenSearch}
          >
            <Search size={21} strokeWidth={1.6} />
          </button>

          <Link to="/wishlist" className="header-icon-btn" aria-label="Wishlist">
            <Heart size={21} strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="header-badge" aria-label={`${wishlistCount} wishlist items`}>
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/account" className="header-icon-btn" aria-label="Account">
            <User size={21} strokeWidth={1.6} />
          </Link>

          <button
            type="button"
            className="header-icon-btn"
            aria-label="Shopping Cart"
            onClick={openDrawer}
          >
            <ShoppingCart size={21} strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="header-badge" aria-label={`${cartCount} items in cart`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
