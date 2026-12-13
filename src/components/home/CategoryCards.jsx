import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

export default function CategoryCards() {
  return (
    <section className="categories-section" aria-label="Shop by Category">
      <div className="container">
        <div className="categories-grid">
          {CATEGORIES.map((category) => (
            <Link key={category.id} to={category.path} className="category-card">
              <div className="category-card-media">
                <picture style={{ display: 'block', width: '100%', height: '100%' }}>
                  {category.mobileImage && (
                    <source media="(max-width: 768px)" srcSet={category.mobileImage} />
                  )}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="category-card-img"
                    loading="lazy"
                  />
                </picture>
              </div>
              <span className="category-card-title">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
