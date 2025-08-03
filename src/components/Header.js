

import React, { useState } from "react";
import ThemeSelector from "./ThemeSelector";
import { Link } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleMenu = () => setMobileMenuOpen(open => !open);

  // Close mobile menu on navigation or theme selection
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`header${mobileMenuOpen ? " open" : ""}`}>
      <div className="header-left">
        <div className="logo">Hipster App</div>
      </div>

      <button
        className="menu-toggle"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        onClick={handleToggleMenu}
      >
        {mobileMenuOpen ? (
          <span className="menu-close">&times;</span>
        ) : (
          <>
            <span className="menu-bar" />
            <span className="menu-bar" />
            <span className="menu-bar" />
          </>
        )}
      </button>

      <nav className={`header-nav${mobileMenuOpen ? " open" : ""}`}>
        <Link to="/" onClick={closeMobileMenu}>Home</Link>
        <Link to="/about" onClick={closeMobileMenu}>About</Link>
        <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>

        <div className="mobile-theme">
          {/* Pass close handler so selecting theme closes menu */}
          <ThemeSelector onThemeSelected={closeMobileMenu} />
        </div>
      </nav>

      <div className="header-right desktop-theme">
        <ThemeSelector />
      </div>
    </header>
  );
}
