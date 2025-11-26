import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiHeart, FiShoppingCart, FiSearch, FiLogOut } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import logo from "../assets/NextItem_logo.png";

// 👉 Random theme colors
const themeColors = [
  "#3b82f6", // blue
  "#10b981", // green
  "#8b5cf6", // purple
  "#f59e0b", // amber
  "#ec4899", // pink
];

const Navbar = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [theme, setTheme] = useState(themeColors[0]);

  const menuRef = useRef();
  const navigate = useNavigate();

  // Redux
  const cartItems = useSelector((state) => state.cart?.items || []);
  const wishlistItems = useSelector((state) => state.wishlist.items || []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = wishlistItems.length;

  // Load user
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // Auto close menu when clicking outside
  useEffect(() => {
    const closeMenu = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", closeMenu);
    return () => document.removeEventListener("mousedown", closeMenu);
  }, []);

  // Random theme change
  const changeTheme = () => {
    const random = themeColors[Math.floor(Math.random() * themeColors.length)];
    setTheme(random);
    document.documentElement.style.setProperty("--theme", random);
  };

  // Search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const NavLinks = [
    { name: "home", path: "/" },
    { name: "shop", path: "/shop" },
    { name: "about", path: "/about" },
  ];

  return (
    <nav className="bg-white shadow-lg px-6 py-4 flex justify-between items-center rounded-full mx-6 mt-4 transition-all duration-300">

      {/* Logo */}
      <NavLink
        to="/"
        className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform duration-300"
      >
        <img src={logo} alt="NextItem" className="h-14 w-auto object-contain" />
      </NavLink>

      {/* Links + Search */}
      <div className="hidden md:flex items-center gap-6">
        {NavLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `relative group text-gray-700 text-lg capitalize transition-colors duration-300 ${
                isActive ? "text-[var(--theme)]" : ""
              }`
            }
          >
            {item.name}
            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-[var(--theme)] group-hover:w-full transition-all duration-300"></span>
          </NavLink>
        ))}

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="relative flex items-center transition-all duration-300"
        >
          <FiSearch
            className={`absolute left-3 text-gray-500 transition-all duration-300 ${
              isFocused ? "text-[var(--theme)] translate-x-[-4px]" : ""
            }`}
            size={18}
          />

          <input
            type="text"
            placeholder="InProgress..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-gray-50 outline-none text-sm w-32 sm:w-40 transition-all duration-500 ${
              isFocused
                ? "w-60 sm:w-72 border-[var(--theme)] shadow-md bg-white"
                : ""
            }`}
          />
        </form>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 text-gray-600 text-xl">

        {/* Theme Button */}
        <motion.button
          onClick={changeTheme}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="w-6 h-6 rounded-full border border-gray-300 shadow cursor-pointer transition"
          style={{ backgroundColor: theme }}
        ></motion.button>

        {/* Wishlist */}
        <NavLink
          to="/wishlist"
          className="relative hover:text-[var(--theme)] transition-all duration-300 cursor-pointer"
        >
          <motion.span
            animate={{ scale: wishlistCount > 0 ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.4 }}
            className="text-xl"
          >
            <FiHeart />
          </motion.span>

          {wishlistCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 text-xs bg-[var(--theme)] text-white rounded-full px-2 py-[1px] font-bold"
            >
              {wishlistCount}
            </motion.span>
          )}
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/cart"
          className="relative hover:text-[var(--theme)] transition-all duration-300 cursor-pointer"
        >
          <motion.span
            animate={{ scale: totalItems > 0 ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.4 }}
          >
            <FiShoppingCart />
          </motion.span>

          {totalItems > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 text-xs bg-[var(--theme)] text-white rounded-full px-2 py-[1px] font-bold"
            >
              {totalItems}
            </motion.span>
          )}
        </NavLink>

        {/* User */}
        {!user ? (
          <NavLink
            to="/login"
            className="text-base hover:text-[var(--theme)] transition-colors duration-300"
          >
            log in
          </NavLink>
        ) : (
          <div className="relative" ref={menuRef}>
            <div
              onClick={() => setOpenMenu((prev) => !prev)}
              className="text-3xl cursor-pointer hover:text-[var(--theme)] transition-transform duration-200 hover:scale-110"
            >
              <FaUserCircle />
            </div>

            {openMenu && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-40 py-2 z-50 border">
                <p className="text-gray-700 text-sm px-4 pb-2 border-b">
                  {user.name}
                </p>

                <NavLink
                  to="/profile"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setOpenMenu(false)}
                >
                  Profile
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 flex items-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
