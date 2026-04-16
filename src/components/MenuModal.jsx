import { useEffect } from 'react';
import './MenuModal.css';

const menuData = [
  {
    category: 'Vegan Starter',
    items: [
      { name: 'Dhal Puri with veg curry', price: '£3.00', desc: 'Chick peas flat bread served with rougaille, chick peas curry & potato, coriander chutney and chilli' },
      { name: 'Plain Dhal Puri', price: '£2.25' },
      { name: 'Roti with veg curry', price: '£3.00', desc: 'Plain flat bread served with rougaille, chick peas curry & potato, coriander chutney and chilli' },
      { name: 'Plain Roti', price: '£1.50' },
      { name: 'Vegetable Spring Roll', price: '£2.00', desc: '5 pieces' },
      { name: 'Gateau Pima', price: '£2.00', desc: 'Grounded yellow split peas with fresh spices and garlic. 5 pieces' },
      { name: 'Vegetable Samosas', price: '£0.75', desc: 'Each' },
      { name: 'Fritters', price: '£0.85', desc: 'Cabbage, potato, aubergine & bread (2 pieces)' },
      { name: 'Gateau Arouille', price: '£0.85', desc: 'Taro Cake. Each' },
    ],
  },
  {
    category: 'Soup',
    items: [
      { name: 'Crab Soup', price: '£8.50', desc: '*Upon request' },
      { name: 'Fishball Soup', price: '£6.50', desc: '5 pieces' },
      { name: 'Halim Soup', price: '£6.00', desc: 'Stew composed of meat, lentil and pounded of wheat and barley made into a thick paste (Friday Special)' },
      { name: 'Lentil Soup', price: '£4.50', desc: 'Vegan' },
    ],
  },
  {
    category: 'Curry',
    items: [
      { name: 'Beef Curry', price: '£9.75' },
      { name: 'Chicken Curry', price: '£8.99' },
      { name: 'Fish Curry', price: '£9.50', desc: 'Fish curry and aubergine cooked from a tender red snapper' },
      { name: 'Goat Curry', price: '£10.99' },
      { name: 'King Prawn Curry', price: '£14.00' },
      { name: 'Lamb Curry', price: '£9.99' },
      { name: 'Octopus Curry', price: '£16.99' },
    ],
  },
  {
    category: 'Vegetarian',
    items: [
      { name: 'Chickpeas and Potato Curry', price: '£6.99' },
      { name: 'Mixed Vegetable Curry', price: '£7.50' },
      { name: 'Spinach and Potato', price: '£7.50' },
    ],
  },
  {
    category: 'Biryani',
    items: [
      { name: 'Beef Biryani', price: '£9.99', desc: '(upon request)' },
      { name: 'Chicken Biryani', price: '£8.99', desc: '(upon request)' },
      { name: 'Fish Biryani', price: '£9.99', desc: '(upon request)' },
      { name: 'Lamb Biryani', price: '£9.99', desc: '(upon request)' },
      { name: 'Vegetable Biryani', price: '£7.99', desc: '(upon request)' },
    ],
  },
  {
    category: 'Fried Rice',
    items: [
      { name: 'Chicken and Egg Fried Rice', price: '£10.49' },
      { name: 'Chicken, Egg and Prawn Fried Rice', price: '£12.99' },
      { name: 'King Prawn Fried Rice', price: '£13.99' },
      { name: 'Lamb & Egg Fried Rice', price: '£11.99' },
      { name: 'Lamb, Egg and Prawn Fried Rice', price: '£14.99' },
      { name: 'Vegetable Fried Rice', price: '£7.49' },
    ],
  },
  {
    category: 'Fried Noodles',
    items: [
      { name: 'Chicken and Egg Fried Noodles', price: '£10.99' },
      { name: 'Chicken Noodles', price: '£9.99' },
      { name: 'Chicken, Egg and Prawn Fried Noodles', price: '£12.49' },
      { name: 'King Prawn Fried Noodles', price: '£14.00' },
      { name: 'Lamb & Egg Fried Noodles', price: '£12.99' },
      { name: 'Lamb, Egg and Prawn Fried Noodles', price: '£14.99' },
      { name: 'Vegetable Fried Noodles', price: '£7.00' },
    ],
  },
  {
    category: 'Roti Dish',
    items: [
      { name: 'Chicken Curry Roti Dish', price: '£8.49' },
      { name: 'Chicken Liver Roti Dish', price: '£8.49' },
      { name: 'Falafel Wraps Roti Dish', price: '£5.00', desc: 'Vegan' },
      { name: 'Fish Vindaye Roti Dish', price: '£8.49' },
      { name: 'Goat Curry Roti Dish', price: '£8.49' },
      { name: 'Lamb Curry Roti Dish', price: '£8.49' },
    ],
  },
  {
    category: 'Jamaican Patties',
    items: [
      { name: 'Beef Patty', price: '£3.00' },
      { name: 'Chicken Patty', price: '£3.00' },
      { name: 'Lamb Patty', price: '£3.00' },
      { name: 'Salt Fish Patty', price: '£3.00' },
      { name: 'Vegetable Patty', price: '£3.00' },
    ],
  },
  {
    category: 'Non-Veg Starter',
    items: [
      { name: 'Chicken Croquette', price: '£0.95', desc: 'Each (upon request)' },
      { name: 'Chicken Cutlet', price: '£1.50', desc: 'Each (Minimum order 5 pieces)' },
      { name: 'Chicken or Lamb Samosas', price: '£0.75', desc: 'Each' },
      { name: 'Chicken Wings', price: '£1.50', desc: '2 pieces' },
      { name: 'Lamb Cutlet', price: '£1.50', desc: 'Each' },
      { name: 'Prawn Croquette', price: '£0.95', desc: 'Each' },
    ],
  },
  {
    category: 'Vindaye',
    items: [
      { name: 'Fish Vindaye', price: '£9.99' },
      { name: 'Octopus Vindaye', price: '£15.49' },
      { name: 'Soya Bean and Potato Vindaye', price: '£7.99', desc: 'Vegan' },
    ],
  },
  {
    category: 'Rougaille',
    items: [
      { name: 'Egg Rougaille', price: '£7.49' },
      { name: 'Fish Rougaille', price: '£9.99' },
      { name: 'King Prawn Rougaille', price: '£12.00' },
      { name: 'Lamb Rougaille', price: '£13.49' },
      { name: 'Octopus Rougaille', price: '£15.99' },
      { name: 'Tofu Rougaille', price: '£7.99', desc: 'Vegan' },
    ],
  },
  {
    category: 'Boiled Rice',
    items: [
      { name: 'Chicken Curry with Boiled Rice', price: '£9.75' },
      { name: 'Fish Curry with Boiled Rice', price: '£9.99' },
      { name: 'Goat Curry with Boiled Rice', price: '£9.99' },
      { name: 'Lamb Curry with Boiled Rice', price: '£9.99' },
      { name: 'Plain Rice', price: '£2.99' },
      { name: 'Vegetable Curry with Boiled Rice', price: '£7.99' },
    ],
  },
  {
    category: 'Bol Renverser (Magic Bowl)',
    items: [
      { name: 'Chicken and Prawn Magic Bowl', price: '£12.00' },
      { name: 'Chicken Magic Bowl', price: '£10.00' },
      { name: 'Chicken, Egg and Prawn Magic Bowl', price: '£13.99' },
    ],
  },
  {
    category: 'Boiled Noodles (Mine Bouille)',
    items: [
      { name: 'Chicken and Egg Boiled Noodles', price: '£10.50' },
      { name: 'Chicken, Egg and Prawn Boiled Noodles', price: '£12.99' },
      { name: 'King Prawn Boiled Noodles', price: '£13.99' },
      { name: 'Lamb & Egg Boiled Noodles', price: '£13.99' },
      { name: 'Lamb, Egg and Prawn Boiled Noodles', price: '£14.99' },
      { name: 'Vegetable Boiled Noodles', price: '£7.99' },
    ],
  },
  {
    category: 'Stuffed Baguettes',
    items: [
      { name: 'Chicken Chop Suey Stuffed Baguettes', price: '£7.00' },
      { name: 'Chicken Liver Stuffed Baguettes', price: '£7.00' },
      { name: 'Fish Vindaye Stuffed Baguettes', price: '£7.50' },
      { name: 'Octopus Vindaye Stuffed Baguettes', price: '£8.00' },
    ],
  },
  {
    category: 'Extras',
    items: [
      { name: 'Chutney', price: '-' },
      { name: 'Homemade Chilli', price: '-' },
      { name: 'Salad', price: '-' },
    ],
  },
  {
    category: 'Drinks',
    items: [
      { name: 'Alouda', price: '£3.00' },
      { name: 'Eski', price: '£2.99' },
      { name: 'Pearona', price: '£2.99' },
      { name: 'Soft Drinks', price: 'Variable' },
    ],
  },
  {
    category: 'Dessert',
    items: [
      { name: 'Banana Tarte', price: '£2.75' },
      { name: 'Feuilleté Custard', price: '£2.50', desc: 'Custard pastry' },
      { name: 'Gateau Coco', price: '£1.50', desc: 'Coconut cake' },
      { name: 'Mawa Samosa', price: '£2.90', desc: 'Large' },
      { name: 'Napolitain', price: '£2.75', desc: 'Large' },
      { name: 'Sutalfine', price: '£2.99' },
    ],
  },
  {
    category: 'Sweets',
    items: [
      { name: 'Gulab Jamun', price: '£1.50' },
      { name: 'Laddoo', price: 'Enquire' },
      { name: 'Piaw', price: '£1.50' },
      { name: 'Rasgulla', price: 'Enquire' },
      { name: 'Rasmalai', price: 'Enquire' },
    ],
  },
];

const MenuModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="menu-modal__backdrop" onClick={onClose}>
      <div className="menu-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="menu-modal__header">
          <div>
            <h2 className="menu-modal__title">Our Full Menu</h2>
            <p className="menu-modal__subtitle">Prices below apply for takeaway only</p>
          </div>
          <button className="menu-modal__close" onClick={onClose} aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Allergens notice */}
        <div className="menu-modal__allergens">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>
            <strong>Allergens:</strong> Some of our products may contain traces of nuts.
            (Please ask a member of staff for any allergens)
          </p>
        </div>

        {/* Menu Sections */}
        <div className="menu-modal__body">
          {menuData.map((section) => (
            <div key={section.category} className="menu-section">
              <h3 className="menu-section__title">{section.category}</h3>
              <div className="menu-section__items">
                {section.items.map((item) => (
                  <div key={item.name} className="menu-item">
                    <div className="menu-item__info">
                      <span className="menu-item__name">{item.name}</span>
                      {item.desc && (
                        <span className="menu-item__desc">{item.desc}</span>
                      )}
                    </div>
                    <span className="menu-item__price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="menu-modal__footer">
          <p className="menu-modal__halal">☪ All of our dishes are Halal</p>
          <p className="menu-modal__disclaimer">Prices may be subject to change</p>
          <a
            href="https://deliveroo.co.uk/menu/london/wood-green/mauritius-paradise"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary menu-modal__order-btn"
          >
            Order on Deliveroo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
