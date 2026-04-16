import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__image-col">
            <div className="about__image-wrapper">
              <img
                src="/images/chef-portrait.png"
                alt="Our Head Chef"
                className="about__image"
              />
              <div className="about__badge">
                <span className="about__badge-number">15+</span>
                <span className="about__badge-text">Years of Tradition</span>
              </div>
            </div>
          </div>

          <div className="about__content-col">
            <p className="section-eyebrow">Our Legacy</p>
            <h2 className="section-title">Who are Mauritius Paradise?</h2>
            <p className="about__description">
              Awarded the "Best Mauritian Kitchen 2023", we are curators of a culinary legacy. 
              Our kitchen is a sanctuary where traditional techniques meet contemporary editorial 
              presentation. Established in 1999, we bring authentic flavors from the island of 
              Mauritius to North London.
            </p>

            <ul className="about__features">
              <li className="about__feature">
                <span className="about__feature-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>
                <span>100% Halal Certified Ingredients</span>
              </li>
              <li className="about__feature">
                <span className="about__feature-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>
                <span>Spices sourced directly from Mauritius</span>
              </li>
              <li className="about__feature">
                <span className="about__feature-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>
                <span>Award-winning family recipes</span>
              </li>
              <li className="about__feature">
                <span className="about__feature-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>
                <span>Fresh, seasonal local produce</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
