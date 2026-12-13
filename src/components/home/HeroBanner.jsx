import { useState } from 'react';
import { BRAND_CONFIG } from '../../data/categories';

export default function HeroBanner() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section className="hero-banner" aria-label="FIGHTCLUB CLOTHING Featured Editorial Banner">
      {!imageMissing ? (
        <img
          src={BRAND_CONFIG.heroBannerPath}
          alt="FIGHTCLUB CLOTHING Men's Fashion Editorial"
          className="hero-banner-img"
          onError={() => setImageMissing(true)}
        />
      ) : (
        <div className="hero-missing-backdrop" aria-hidden="true" />
      )}

      <div className="hero-scrim" aria-hidden="true" />

      {imageMissing && (
        <div className="hero-missing-tag">
          Hero photograph pending — place supplied hero-banner.jpg in public/assets/hero/
        </div>
      )}

      <div className="hero-overlay-content">
        <h1 className="hero-brand-display">{BRAND_CONFIG.shortName}</h1>
        <p className="hero-brand-sub">MEN</p>
      </div>
    </section>
  );
}
