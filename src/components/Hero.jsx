import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__overlay"></div>
      <img
        src="/images/hero-noodles.png"
        alt="Mauritian street food"
        className="hero__bg-image"
      />
      <div className="hero__content container">
        <p className="section-eyebrow hero__eyebrow">Authentic Mauritian Cuisine</p>
        <h1 className="hero__title">
          Mauritian <br />Street-Food <span className="hero__title-accent">Delivered</span>
        </h1>
        <p className="hero__subtitle">
          A curated editorial experience of island flavors, brought straight from the bustling markets of Port Louis to your doorstep.
        </p>
        <div className="hero__actions">
          <a
            href="https://deliveroo.co.uk/menu/london/wood-green/mauritius-paradise"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hero__btn"
          >
            Order Now
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#cuisine" className="btn-secondary hero__btn-secondary">
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
