import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import logoImg from "../assets/img.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Heritage", path: "/heritage" },
    { name: "360° Temple View", path: "/thanjavur-360" },
    { name: "Upload Manuscript", path: "/upload" },
    { name: "About", path: "/about" },
    { name: "Feedback", path: "/feedback" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/85 backdrop-blur-md h-[96px] flex items-center border-b border-yellow-500/30 shadow-2xl ${scrollY > 30 ? "bg-black/95 shadow-2xl" : "bg-black/85"
        }`}
    >
      <div className="w-full max-w-full px-6 md:px-14 lg:px-20 flex justify-between items-center py-4">

        {/* Brand Logo & AGARAM Title in Yellow/Gold */}
        <Link to="/" className="flex items-center space-x-3.5 group">
          <img
            src={logoImg}
            alt="AGARAM Logo"
            className="w-18 h-18 md:w-20 md:h-20 rounded-full border-2 border-yellow-500 shadow-md object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col justify-center">
            <h1
              className="text-2xl md:text-3xl font-extrabold tracking-wider text-yellow-500 drop-shadow-md"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              AGARAM
            </h1>
            <p className="text-xs italic text-gray-300 font-medium tracking-wide hidden sm:block">
              "A manuscript not submitted is a book not published."
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-4 md:space-x-6 font-sans">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm md:text-base transition-all duration-200 ${isActive
                  ? "bg-yellow-500 text-[#371D10] font-extrabold shadow-none border-none"
                  : "text-yellow-500 font-semibold hover:text-yellow-400"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Search Bar */}
          <div className="relative ml-2">
            <input
              type="text"
              placeholder="Search..."
              aria-label="Search Heritage"
              className="w-36 focus:w-48 rounded-full py-1.5 pl-3.5 pr-8 text-xs font-medium bg-black/60 border border-yellow-500/40 text-parchment placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300"
            />
            <FaSearch className="absolute right-3 top-2.5 text-xs text-yellow-500" />
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center p-2.5 rounded-lg bg-black/60 border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/20 transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <nav className="lg:hidden fixed top-[96px] left-0 w-full bg-black/95 border-b border-yellow-500/30 text-parchment shadow-2xl animate-fadeIn">
          <ul className="flex flex-col space-y-2 p-6 font-sans">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={toggleMenu}
                    className={`block px-4 py-3 rounded-lg text-base transition-all ${isActive
                      ? "bg-yellow-500 text-[#371D10] font-extrabold shadow-none"
                      : "text-yellow-500 font-semibold hover:text-yellow-400"
                      }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full py-2.5 pl-4 pr-10 rounded-lg text-sm bg-black/60 border border-yellow-500/40 text-parchment placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <FaSearch className="absolute right-3 top-3.5 text-yellow-500" />
              </div>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
