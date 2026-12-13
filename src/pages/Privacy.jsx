import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../data/categories';

export default function Privacy() {
  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Privacy Policy</span>
        </nav>

        <h1 className="page-title">Privacy Policy</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14.5px', lineHeight: 1.7, color: '#333333' }}>
          <p>
            <strong>{BRAND_CONFIG.name}</strong> respects your privacy. This demonstration application stores your cart, wishlist, and demo order confirmations locally in your browser using <code>localStorage</code>.
          </p>
          <p>
            Information entered during demo checkout (customer name, email, phone, and delivery address) is used solely to display the simulated order confirmation screen and is not transmitted to any third-party payment processor.
          </p>
          <p>
            If you have questions regarding our store or privacy practices, reach out at{' '}
            <a href={BRAND_CONFIG.emailHref} style={{ color: '#d91408', fontWeight: 500 }}>
              {BRAND_CONFIG.email}
            </a>{' '}
            or{' '}
            <a href={BRAND_CONFIG.phoneHref} style={{ color: '#d91408', fontWeight: 500 }}>
              {BRAND_CONFIG.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
