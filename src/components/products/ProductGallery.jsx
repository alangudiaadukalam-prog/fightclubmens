import { useState } from 'react';
import { ChevronLeft, ChevronRight, Share2 } from 'lucide-react';

export default function ProductGallery({ images, productName, onShare }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images && images.length > 0 ? images : [];

  const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="pdp-gallery">
      <div className="pdp-main-media">
        <img
          src={safeImages[activeIndex]}
          alt={`${productName} view ${activeIndex + 1}`}
          className="pdp-main-img"
        />

        {onShare && (
          <button
            type="button"
            className="pdp-mobile-share-fab"
            aria-label="Share product"
            onClick={onShare}
          >
            <Share2 size={18} strokeWidth={1.8} />
          </button>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="pdp-dots" role="tablist" aria-label="Product photos">
          {safeImages.map((imgSrc, idx) => (
            <button
              key={imgSrc}
              type="button"
              className={`pdp-dot ${idx === activeIndex ? 'active' : ''}`}
              aria-label={`View photo ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}

      {safeImages.length > 1 && (
        <div className="pdp-gallery-nav">
          <div className="pdp-thumbs">
            {safeImages.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                type="button"
                className={`pdp-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
                aria-label={`View image ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img src={imgSrc} alt={`${productName} thumbnail ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="pdp-icon-circle"
              style={{ border: '1px solid #e5e5e5' }}
              aria-label="Previous photo"
              onClick={prevImage}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="pdp-icon-circle"
              style={{ border: '1px solid #e5e5e5' }}
              aria-label="Next photo"
              onClick={nextImage}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
