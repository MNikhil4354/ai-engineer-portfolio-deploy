
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container">

        {/* Logo */}
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          Manjula Sai Nikhil<span>.</span>
        </a>

        {/* Navigation Links */}
        <div
          id="mobile-navigation"
          className={`nav-links ${isOpen ? "active" : ""}`}
        >
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={closeMenu}
            >
              {name}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="nav-button"
          onClick={closeMenu}
        >
          Let's Connect
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
