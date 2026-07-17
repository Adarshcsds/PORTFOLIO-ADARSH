import "./Navbar.css";

import { useState, useEffect } from "react";

import { Menu, X, Moon, Sun } from "lucide-react";

function Navbar({ darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [

    { id: "home", label: "Home" },

    { id: "skills", label: "Skills" },

    { id: "projects", label: "Projects" },

    { id: "experience", label: "Experience" },

    { id: "certificates", label: "Certificates" },

    { id: "contact", label: "Contact" },

  ];

  useEffect(() => {

  const handleScroll = () => {

    const sections = document.querySelectorAll("section");

    let current = "home";

    let minDistance = Number.MAX_VALUE;

    sections.forEach((section) => {

      const distance = Math.abs(section.getBoundingClientRect().top - 90);

      if (distance < minDistance) {

        minDistance = distance;
        current = section.id;

      }

    });

    setActiveSection(current);

  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };

}, []);
    return (

    <nav className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <a href="#home" className="logo">

          AD.

        </a>

        {/* Desktop Navigation */}

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>

          {navLinks.map((link) => (

            <li key={link.id}>

              <a

                href={`#${link.id}`}

                className={`nav-link ${
                  activeSection === link.id ? "active" : ""
                }`}

                onClick={() => setMenuOpen(false)}

              >

                {link.label}

              </a>

            </li>

          ))}

        </ul>

        {/* Right Side */}

        <div className="navbar-right">

          <button

            className="theme-toggle"

            onClick={() => setDarkMode(!darkMode)}

          >

            {darkMode ? <Sun size={22} /> : <Moon size={22} />}

          </button>

          <button

            className="menu-btn"

            onClick={() => setMenuOpen(!menuOpen)}

          >

            {menuOpen ? <X size={26} /> : <Menu size={26} />}

          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;