import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Appointment", path: "/appointment" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
  ];

  // Scroll behavior
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load user info from localStorage
  useEffect(() => {
    const storedUser = {
      name: localStorage.getItem("name"),
      email: localStorage.getItem("email"),
      role: localStorage.getItem("role"),
      id: localStorage.getItem("userId"),
    };
    if (storedUser.name) setUser(storedUser);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${
        isScrolled
          ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4"
          : "bg-white py-4 md:py-6"
      }`}
    >
      {/* Logo */}
      <a href="/" className="flex items-center gap-2 cursor-pointer hover:text-[#646CFF]">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-9 w-9 ${isScrolled ? "invert opacity-80" : ""}`}
        >
          <rect x="14" y="18" width="12" height="16" rx="3" fill="#eab308" />
          <rect x="17" y="6" width="6" height="12" rx="2" fill="#a21caf" />
          <rect x="18.5" y="2" width="3" height="6" rx="1.5" fill="#44403c" />
        </svg>
        <span className="font-bold text-lg tracking-wide">Dounia Nails</span>
      </a>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link, i) => (
          <a
            key={i}
            href={link.path}
            className="group relative text-gray-700 hover:text-[#646CFF]"
          >
            {link.name}
            <div className = "absolute b-[-4px] left-0 w-0 h-0.5 bg-[#646CFF] group-hover:w-full transition-all duration-300" />
          </a>
        ))}
      </div>

      {/* Right Section */}
      <div className = "hidden md:flex items-center gap-4 relative" ref={dropdownRef}>
        {user ? (
          <>
            {/* Profile Icon */}
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className = "relative cursor-pointer flex items-center gap-2"
            >
              <div className = "w-9 h-9 flex items-center justify-center rounded-full bg-[#646CFF] text-white font-semibold">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-12 right-0 w-50 bg-white border border-gray-200 rounded-lg shadow-lg pb-2 animate-fadeIn">
                <div className="px-4 py-1 rounded-t-lg text-gray-700 text-sm border-b bg-gray-200 border-gray-100 flex flex-col text-left">
                  <span className="font-semibold text-lg ">{user.name?.charAt(0).toUpperCase() + user.name.slice(1)}</span>
                  <span className="text-blue-600 text-[12px] ">{user.email}</span> 
                </div>
                
                  <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    user.role === "admin" ? navigate("/admin") : navigate("/user");
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Dashboard
                </button>
                
                
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate("/settings");
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-100"
                >
                  Logout
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 rounded-md border border-gray-700 text-gray-700 hover:border-[#646CFF] hover:text-[#646CFF] transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-4 py-2 rounded-md bg-black text-white hover:bg-[#646CFF] transition"
            >
              Sign Up
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`h-6 w-6 cursor-pointer ${isScrolled ? "invert" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>
    </nav>
  );
}

export default Header;
