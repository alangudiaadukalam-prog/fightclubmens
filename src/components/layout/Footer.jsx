import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-card">
        <div className="footer-left-col">
          <div className="footer-contact-list">
            <div className="footer-contact-row">
              <span className="footer-contact-label">Call us</span>
              <a href={BRAND_CONFIG.phoneHref} className="footer-contact-value">
                <span className="footer-icon-box">
                  <Phone size={17} strokeWidth={1.7} />
                </span>
                <span>{BRAND_CONFIG.phone}</span>
              </a>
            </div>

            <div className="footer-contact-row">
              <span className="footer-contact-label">Write To Us</span>
              <a href={BRAND_CONFIG.emailHref} className="footer-contact-value">
                <span className="footer-icon-box">
                  <Mail size={17} strokeWidth={1.7} />
                </span>
                <span>{BRAND_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <hr className="footer-divider" />

          <div className="footer-legal-links">
            <Link to="/terms" className="footer-accent-link">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="footer-accent-link">
              Privacy policy
            </Link>
          </div>
        </div>

        <div className="footer-right-col">
          <div>
            <h3 className="footer-heading">Follow Us On</h3>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Follow FIGHTCLUB CLOTHING on Instagram"
            >
              <Instagram size={25} strokeWidth={1.7} />
            </a>
          </div>

          <div className="footer-address-block">
            <h3 className="footer-address-heading">Shop Address</h3>
            <a
              href={BRAND_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-maps-link"
            >
              <span className="footer-icon-box">
                <MapPin size={17} strokeWidth={1.7} />
              </span>
              <span className="footer-maps-text">{BRAND_CONFIG.mapsLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
