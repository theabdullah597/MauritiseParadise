import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: "Cuisine", href: "#cuisine" },
    { label: "Our Story", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <a href="#" className="navbar__logo">
          <img
            src="/images/favicon.png"
            alt="Mauritius Paradise"
            className="navbar__logo-img"
          />
          <div className="navbar__logo-text-group">
            <span className="navbar__logo-name">Mauritius</span>
            <span className="navbar__logo-tagline">Paradise</span>
          </div>
        </a>

        <nav className={`navbar__nav ${mobileOpen ? "navbar__nav--open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar__link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://deliveroo.co.uk/menu/london/wood-green/mauritius-paradise"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary navbar__cta"
          >
            Order Now
          </a>
        </nav>

        <a
          href="https://deliveroo.co.uk/menu/london/wood-green/mauritius-paradise"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary navbar__cta navbar__cta--desktop"
        >
          Order Now
        </a>

        <button
          className={`navbar__hamburger ${mobileOpen ? "navbar__hamburger--active" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
