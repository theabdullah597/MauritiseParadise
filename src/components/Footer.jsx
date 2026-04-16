import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <img
                src="/images/favicon.png"
                alt="Mauritius Paradise"
                className="footer__logo-img"
              />
              <div className="footer__logo-text-group">
                <span className="footer__logo-name">Mauritius</span>
                <span className="footer__logo-tagline">Paradise</span>
              </div>
            </div>
            <p className="footer__tagline">
              A Curated Mauritian Experience. Bringing the authentic spirit of
              island hospitality to your dinner table.
            </p>

            <div className="footer__contact-info">
              <a
                className="footer__contact-item"
                href="mailto:info@mauritiusparadisecatering.co.uk"
              >
                <svg
                  className="footer__contact-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>info@mauritiusparadisecatering.co.uk</span>
              </a>

              <div className="footer__contact-item">
                <svg
                  className="footer__contact-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  Unit 63, Market Hall, Wood Green Shopping Centre, London N22
                  6YQ
                </span>
              </div>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__links">
              <li>
                <a href="#cuisine">Cuisine</a>
              </li>
              <li>
                <a href="#about">Our Story</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Legal</h4>
            <ul className="footer__links">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
              <li>
                <a href="#">Press Kit</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">OPENING HOURS</h4>
            <ul className="footer__hours">
              <li>
                <span className="footer__hours-day">Mon-Sat</span>
                <span className="footer__hours-time">9:30 AM to 6 PM</span>
              </li>
              <li>
                <span className="footer__hours-day">
                  Sun &amp; Bank Holidays
                </span>
                <span className="footer__hours-time">11 AM to 5 PM</span>
              </li>
            </ul>
            <div className="footer__hours-note">
              (confirm via website or Facebook)
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} Mauritius Paradise. All rights
            reserved.
          </p>
          {/* <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="Facebook">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="footer__social" aria-label="Instagram">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="footer__social" aria-label="Twitter">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
