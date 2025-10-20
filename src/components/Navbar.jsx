import React, { useState, useEffect } from "react";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);

      const sections = ["home", "about", "projects", "skills", "contact"];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    setActiveSection(item.toLowerCase());
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/20 dark:border-gray-700/20"
            : "bg-white/10 dark:bg-gray-900/10 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl font-bold text-lg transform group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  &lt;/&gt;
                </div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300">
                Sandeep.dev
              </h1>
            </div>

            <div className="hidden md:flex items-center space-x-2">
              <ul className="flex space-x-1 bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-full p-1 border border-white/20 dark:border-gray-600/30">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item);
                      }}
                      className={`relative px-6 py-2.5 rounded-full font-medium transition-all duration-300 group ${
                        activeSection === item.toLowerCase()
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105"
                          : "text-gray-700 dark:text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500"
                      }`}
                    >
                      {item}
                      <span
                        className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 ${
                          activeSection === item.toLowerCase()
                            ? "w-3/4"
                            : "group-hover:w-3/4"
                        }`}
                      ></span>
                    </a>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="relative p-3 ml-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white transition-all duration-300 transform hover:scale-110 shadow-lg group overflow-hidden"
              >
                <div className="relative w-6 h-6 flex items-center justify-center">
                  {darkMode ? <FaSun /> : <FaMoon />}
                </div>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("Contact");
                }}
                className="relative ml-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl group overflow-hidden"
              >
                <span className="relative flex items-center space-x-2">
                  <span>Let's Talk</span>
                </span>
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white transition-all duration-300 hover:scale-110 shadow-lg"
            >
              {mobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-800 rounded-xl shadow-xl mt-4 p-6 border border-gray-200 dark:border-gray-700">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item);
                      }}
                      className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        activeSection === item.toLowerCase()
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "text-gray-800 dark:text-gray-100 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white"
                      }`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-xl text-yellow-400 dark:text-white"
                >
                  {darkMode ? <FaSun /> : <FaMoon />}
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="h-20"></div>
    </>
  );
}
