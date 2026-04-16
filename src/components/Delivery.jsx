import './Delivery.css';

const Delivery = () => {
  return (
    <section className="delivery">
      <div className="delivery__inner container">
        <div className="delivery__content">
          <p className="section-eyebrow delivery__eyebrow">Fast Delivery</p>
          <h2 className="delivery__title">We Now Deliver!</h2>
          <p className="delivery__desc">
            Find us on Deliveroo for the fastest island food experience in the city. 
            Fresh flavors, delivered hot to your door.
          </p>
          <a
            href="https://deliveroo.co.uk/menu/london/wood-green/mauritius-paradise"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary delivery__btn"
          >
            Order on Deliveroo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
        <div className="delivery__visual">
          <div className="delivery__icon-circle">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
              <polyline points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
