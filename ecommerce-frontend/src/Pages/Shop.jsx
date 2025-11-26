// src/Pages/Shop.jsx
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

import { toggleWishlist } from "../redux/wishlistSlice";
import FireworkPop from "../components/FireworkPop";

const Shop = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const cart = useSelector((state) => state.cart.items || []);
  const wishlist = useSelector((state) => state.wishlist.items);

  const [fireworkId, setFireworkId] = useState(null);

  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("");

  // Fetch products
 useEffect(() => {
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const first = await axios.get("http://localhost:3000/products");

      console.log("🔥 First page:", first.data);

      const totalPages = first.data.totalPages;
      let allProducts = [...first.data.products];

      // Fetch remaining pages
      for (let page = 2; page <= totalPages; page++) {
        const res = await axios.get(`http://localhost:3000/products?page=${page}`);
        console.log(`🔥 Page ${page}:`, res.data);
        allProducts = [...allProducts, ...res.data.products];
      }

      setRawData(allProducts); // <-- final merged 36 products
    } catch (err) {
      console.error("Shop fetch error:", err);
      setError("Failed to load products");
    }
    setLoading(false);
  };

  fetchProducts();
}, []);



  // Read category from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get("category");
    if (cat) setCategory(cat);
  }, [location.search]);

  // Category list
  const categories = useMemo(() => {
    const setCat = new Set(rawData.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(setCat)];
  }, [rawData]);

  // Filtering
  const filtered = useMemo(() => {
    let list = [...rawData];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));

    if (sortBy === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "rating_desc") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [rawData, search, category, minPrice, maxPrice, sortBy]);

  // Show ALL products
  const visibleProducts = filtered;

  // Login check
  const ensureLogin = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to continue");
      navigate("/login");
      return false;
    }
    return true;
  };

  // Add to cart
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    if (!ensureLogin()) return;

    dispatch(addToCart(product));
    toast.success("Item added to cart!");
  };

  const handleIncrease = (e, id) => {
    e.stopPropagation();
    if (!ensureLogin()) return;
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (e, id) => {
    e.stopPropagation();
    dispatch(decreaseQuantity(id));
  };

  const handleCardClick = (product) => {
    navigate(`/product/${product._id}`);
  };

  // Wishlist handler
  const handleWishlist = (e, product) => {
    e.stopPropagation();
    if (!ensureLogin()) return;

    const isAlready = wishlist.some((p) => p._id === product._id);

    dispatch(toggleWishlist(product));

    if (!isAlready) {
      setFireworkId(product._id);
      setTimeout(() => setFireworkId(null), 600);
    }
  };

  return (
    <div className="px-6 py-10">
      <h2 className="text-center text-4xl font-extrabold mb-8 tracking-wide text-gray-800">
        Shop
      </h2>

      {/* Filters */}
      <div className="bg-white border rounded-xl p-4 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border rounded-full outline-none w-64"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border rounded-full"
          >
            {categories.map((c) => (
              <option value={c} key={c}>
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="px-3 py-2 border rounded-full w-20"
          />

          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="px-3 py-2 border rounded-full w-20"
          />
        </div>

        <div className="flex gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border rounded-full"
          >
            <option value="">Default</option>
            <option value="price_asc">Price Low → High</option>
            <option value="price_desc">Price High → Low</option>
            <option value="rating_desc">Rating High → Low</option>
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-20 text-gray-500">Loading products...</div>
      )}

      {/* Error */}
      {error && <div className="text-center py-20 text-red-500">{error}</div>}

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {!loading &&
          !error &&
          visibleProducts.map((product) => {
            const cartItem = cart.find((c) => c._id === product._id);
            const inWishlist = wishlist.some(
              (item) => item._id === product._id
            );

            return (
              <motion.div
                layout
                key={product._id}
                onClick={() => handleCardClick(product)}
                whileHover={{
                  y: -6,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                }}
                className="rounded-xl p-4 bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group relative"
              >
                <FireworkPop trigger={fireworkId === product._id} />

                {/* Product Image */}
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={
                      product.image ||
                      product.thumbnail ||
                      product.images?.[0] ||
                      "https://via.placeholder.com/300?text=No+Image"
                    }
                    alt={product.title}
                    className="h-52 w-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="font-semibold text-lg mt-3">{product.title}</h3>

                {/* Price + Wishlist + Rating */}
                <div className="flex items-center justify-between mt-2">
                  <p className="text-green-600 text-lg font-bold">
                    ₹{product.price}
                  </p>

                  <button
                    onClick={(e) => handleWishlist(e, product)}
                    className="bg-white p-1.5 rounded-full shadow hover:scale-110 transition mx-2"
                  >
                    <motion.span
                      animate={{ scale: inWishlist ? [1, 1.3, 1] : 1 }}
                      transition={{ duration: 0.3 }}
                      className={`text-[20px] ${
                        inWishlist ? "text-red-500" : "text-gray-400"
                      }`}
                    >
                      ❤️
                    </motion.span>
                  </button>

                  <p className="text-yellow-500 text-md">⭐ {product.rating}</p>
                </div>

                {/* Cart controls */}
                <div className="flex justify-center mt-4">
                  {!cartItem ? (
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className="bg-green-600 w-[80%] text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center w-[80%] justify-center gap-3 bg-gray-100 px-3 py-2 rounded-lg shadow-inner">
                      <button
                        onClick={(e) => handleDecrease(e, product._id)}
                        className="bg-gray-300 w-[30%] hover:bg-gray-400 px-2 py-1 rounded-md"
                      >
                        -
                      </button>

                      <span className="text-lg font-semibold">
                        {cartItem.qty}
                      </span>

                      <button
                        onClick={(e) => handleIncrease(e, product._id)}
                        className="bg-gray-300 w-[30%] hover:bg-gray-400 px-2 py-1 rounded-md"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
};

export default Shop;
