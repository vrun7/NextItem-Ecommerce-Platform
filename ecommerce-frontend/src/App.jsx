import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./Components/Navbar";
import Loader from "./Components/Loader";

import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Wishlist from "./Pages/Wishlist";
import Cart from "./Pages/Cart";
import ProfileDashboard from "./Pages/ProfileDashboard";
import Checkout from "./Pages/Checkout";
import OrderSuccess from "./Pages/OrderSuccess";
import ProductDetails from "./Pages/ProductDetails";
import About from "./Pages/About";
import ContactUs from "./Pages/Contact";
import TrackOrder from "./Pages/TrackOrder";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


// -------------------------------------------------
// 🌟 AppContent can now receive loading from props
// -------------------------------------------------
function AppContent({ loading }) {
  const location = useLocation();

  const hideNavbarRoutes = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {/* Navbar */}
      {!shouldHideNavbar && <Navbar />}

      {/* Global Loader */}
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      {/* Routes only show when loading is false */}
      {!loading && (
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          
          <Route path="/profile" element={<ProfileDashboard />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />

          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      )}

      <ToastContainer position="top-right" autoClose={1500} />
    </>
  );
}

// -------------------------------------------------
// 🌟 Main App
// -------------------------------------------------
const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Smooth intro animation
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {/* Pass loading state to AppContent */}
      <AppContent loading={loading} />
    </Router>
  );
};

export default App;
