import { NavLink } from 'react-router-dom';
import { X, Mail, Phone } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../../data/categories';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import BrandLogo from '../common/BrandLogo';

export default function MobileMenu({ isOpen, onClose }) {
  useBodyScrollLock(isOpen);

  if (!isOpen) return null;

  return (
    <div
      className="mobile-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      onClick={onClose}
    >
      <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="mobile-drawer-head">
          <BrandLogo size="md" />
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={24} strokeWidth={1.8} />
          </button>
        </div>

        <ul className="mobile-drawer-nav">
          {NAV_LINKS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer-contact">
          <a href={BRAND_CONFIG.emailHref} className="mobile-drawer-contact-link">
            <Mail size={17} strokeWidth={1.6} />
            <span>{BRAND_CONFIG.email}</span>
          </a>
          <a href={BRAND_CONFIG.phoneHref} className="mobile-drawer-contact-link">
            <Phone size={17} strokeWidth={1.6} />
            <span>{BRAND_CONFIG.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
