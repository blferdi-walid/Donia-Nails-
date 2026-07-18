import { X, Menu, ChevronDown, ChevronUp } from "lucide-react";
import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function AdminLayout() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Function for active link style
  const navLinkClass = ({ isActive }) =>
    `flex items-center text-sm border-b border-gray-300 py-3 px-8 m-0 group ${
      isActive
        ? "bg-[#465FFF] text-white"
        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
    }`;

  const toggleDropdown = (menuName) => {
    setOpenDropdown(openDropdown === menuName ? null : menuName);
  };

  // Load user info from localStorage
  useEffect(() => {
    const storedUser = {
      name: localStorage.getItem("name"),
      email: localStorage.getItem("email"),
      role: localStorage.getItem("role"),
      userId: localStorage.getItem("userId"),
    };
    if (storedUser.name) setUser(storedUser);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".dropdown-menu") &&
        !e.target.closest(".profile-btn")
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/");
  };

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Navbar */}
      <nav className="top-0 h-[50px] z-50 w-full flex items-center justify-between bg-white border-b border-gray-200">
        <div className="px-3 py-1 lg:px-5 lg:pl-3 w-full flex justify-between">
          {/* Left side */}
          <div className="flex items-center justify-start">
            {/* Hamburger menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="block lg:hidden"
            >
              <Menu className="w-6 h-6 text-gray-700" />
              <span className="sr-only">Open sidebar</span>
            </button>

            <a href="#" className="flex ms-2 md:me-24">
              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="h-8 me-3"
                alt="Logo"
              />
              <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap">
                Admin Dashboard
              </span>
            </a>
          </div>

          {/* Right side (User Profile) */}
          <div className="flex items-center relative">
            <div className="flex items-center ms-3 relative">
              {/* Profile Icon */}
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="relative cursor-pointer flex items-center gap-2 profile-btn"
              >
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-[#646CFF] text-white font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                {isDropdownOpen ? (
                  <ChevronUp className="h-4 w-4 text-gray-600" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                )}
              </div>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute top-12 right-0 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50 dropdown-menu">
                  <div className="px-4 py-2 text-gray-700 text-sm border-b border-gray-100">
                    👋 {user?.name || "User"}
                  </div>
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate("/");
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    Profile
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
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <aside
          id="logo-sidebar"
          className={`fixed lg:relative top-0 left-0 z-40 h-full bg-white border-r border-gray-200
            transition-all duration-500 ease-in-out
            ${
              isOpen
                ? "translate-x-0 w-full sm:w-2/3 md:w-1/2 lg:w-64"
                : "-translate-x-full lg:translate-x-0 lg:w-64"
            }`}
          aria-label="Sidebar"
        >
          {/* Close Button (mobile) */}
          <div className="w-full pt-5 pb-5 lg:hidden flex items-center justify-end px-4">
            <X
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 text-gray-600 cursor-pointer hover:text-blue-600"
            />
          </div>

          {/* Sidebar Content */}
          <div className="h-full overflow-y-auto bg-white">
            <ul className="space-y-2 font-medium">
              <NavLink to="/admin" end className={navLinkClass}>
                Dashboard
              </NavLink>

              {/* Add New Dropdown */}
              <li className="border-b border-gray-200 w-full">
                <button
                  onClick={() => toggleDropdown("employers")}
                  className="flex items-center justify-between w-full px-8 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm"
                >
                  + Add New
                  {openDropdown === "employers" ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {openDropdown === "employers" && (
                  <ul className="border-l bg-gray-200">
                    <NavLink to="/admin/Add-Employee" className={navLinkClass}>
                      + Add Employer
                    </NavLink>
                    <NavLink to="/admin/add-user" className={navLinkClass}>
                      + Add User
                    </NavLink>
                  </ul>
                )}
              </li>

              {/* Appointment Dropdown */}
              <li className="border-b border-gray-200">
                <button
                  onClick={() => toggleDropdown("appointment")}
                  className="flex justify-between items-center w-full px-8 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm"
                >
                  Appointment
                  {openDropdown === "appointment" ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {openDropdown === "appointment" && (
                  <ul className="bg-gray-200">
                    <NavLink to="/admin/appointments" className={navLinkClass}>
                      My Appointment
                    </NavLink>
                    <NavLink
                      to="/admin/add-appointment"
                      className={navLinkClass}
                    >
                      + Add Appointment
                    </NavLink>
                  </ul>
                )}
              </li>

              {/* Static Links */}
              <NavLink to="/admin/users" className={navLinkClass}>
                Users
              </NavLink>
              <NavLink to="/admin/employers" className={navLinkClass}>
                Employers
              </NavLink>
              <NavLink to="/admin/calendar" className={navLinkClass}>
                Calendar
              </NavLink>
              <NavLink to="/admin/parameter" className={navLinkClass}>
                Parameter
              </NavLink>
              <NavLink to="/admin/analyses" className={navLinkClass}>
                Analyses
              </NavLink>
              <NavLink to="/admin/finance" className={navLinkClass}>
                Finance
              </NavLink>
              <NavLink to="/admin/history" className={navLinkClass}>
                History
              </NavLink>
            </ul>
          </div>
        </aside>

        {/* Overlay (Mobile) */}
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          ></div>
        )}

        {/* Main content */}
        <div className="w-full h-screen overflow-auto bg-gray-50">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
