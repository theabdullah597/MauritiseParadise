import { useState } from 'react';
import './PopularDishes.css';
import MenuModal from './MenuModal';

const dishes = [
  {
    title: 'Fried Rice',
    description: 'Wok-tossed jasmine rice with farm-fresh vegetables and our signature spice blend.',
    image: '/images/fried-rice.png',
  },
  {
    title: 'Rougaille',
    description: 'Classic Mauritian Creole tomato-based sauce infused with thyme and ginger.',
    image: '/images/rougaille.png',
  },
  {
    title: 'Fried Noodles',
    description: 'Mine Frit — Artisan noodles tossed with island greens and local umami.',
    image: '/images/fried-noodles.png',
  },
  {
    title: 'Island Soup',
    description: 'A comforting, aromatic broth served with delicate handmade dumplings.',
    image: '/images/island-soup.png',
  },
];

const PopularDishes = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <section className="popular" id="cuisine">
        <div className="container">
          <div className="popular__header">
            <p className="section-eyebrow">Curated Selection</p>
            <h2 className="section-title">Our Most Popular Dishes</h2>
            <p className="section-description">
              Each dish is a love letter to the island, crafted with spices sourced directly from Mauritius.
            </p>
          </div>

          <div className="popular__grid">
            {dishes.map((dish, index) => (
              <article
                key={dish.title}
                className="dish-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="dish-card__image-wrapper">
                  <img src={dish.image} alt={dish.title} className="dish-card__image" />
                </div>
                <div className="dish-card__body">
                  <h3 className="dish-card__title">{dish.title}</h3>
                  <p className="dish-card__desc">{dish.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="popular__cta">
            <button
              className="btn-secondary popular__menu-btn"
              onClick={() => setMenuOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              Display Menu
            </button>
          </div>
        </div>
      </section>

      <MenuModal isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default PopularDishes;
