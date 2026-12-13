import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../data/categories';

export default function Terms() {
  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span className="breadcrumb-current">Terms &amp; Conditions</span>
        </nav>

        <h1 className="page-title">Terms &amp; Conditions</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14.5px', lineHeight: 1.7, color: '#333333' }}>
          <p>
            Welcome to <strong>{BRAND_CONFIG.name}</strong>. By accessing and browsing this storefront demonstration website, you agree to the storefront guidelines outlined below.
          </p>
          <p>
            All product listings, prices, and imagery shown on this storefront are for client demonstration of {BRAND_CONFIG.name}. No real payments are processed through the demo checkout flow.
          </p>
          <p>
            Actual garment colour may vary slightly due to photographic lighting sources or your device display settings.
          </p>
          <p>
            For enquiries, contact us at{' '}
            <a href={BRAND_CONFIG.emailHref} style={{ color: '#d91408', fontWeight: 500 }}>
              {BRAND_CONFIG.email}
            </a>{' '}
            or call{' '}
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
