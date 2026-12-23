import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Menu from "../Menu/Menu";
import "./Header.scss";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const handleLogoBounce = () => {
    setBouncing(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setBouncing(true));
    });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const handleMainLogoClick = () => {
    closeMenu();
    handleLogoBounce();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className={`header_container ${scrolled ? "header_container--scrolled" : ""} ${isOpen ? "header_container--menu-open" : ""}`}>
      <div className="header">
        <Link to="/" onClick={handleMainLogoClick} className="header_logoLink">
          <img
            className={`header_logo ${bouncing ? "header_logo--bounce" : ""}`}
            src="/logo-riseup.svg"
            alt="website logo"
            onAnimationEnd={() => setBouncing(false)}
          />
          <span className={`header_brandName ${scrolled ? "header_brandName--visible" : ""}`}>
            Rise up Communication
          </span>
        </Link>

        <div className="header_desktopMenu">
          <Menu closeMenu={closeMenu} compact />
        </div>

        <button
          className={`header_burger ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div id="mobile-menu" className={`header_mobileMenu ${isOpen ? "is-open" : ""}`}>
        <Menu closeMenu={closeMenu} mobile />
      </div>
    </div>
  );
}
