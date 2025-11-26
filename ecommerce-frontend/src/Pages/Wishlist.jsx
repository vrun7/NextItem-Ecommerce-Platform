// src/Pages/Wishlist.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleWishlist } from "../redux/wishlistSlice";
import { addToCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.wishlist.items);
  const cart = useSelector((state) => state.cart.items || []);

  // No fetching required
  const wishlistProducts = wishlist;

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleOpenProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="px-6 py-10">
      <h2 className="text-center text-4xl font-bold mb-10">
        Your Wishlist ❤️
      </h2>

      {wishlistProducts.length === 0 && (
        <p className="text-center text-gray-600 text-lg">
          Your wishlist is empty.
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {wishlistProducts.map((product) => {
          const inCart = cart.find((c) => c._id === product._id);

          return (
            <motion.div
              key={product._id}
              whileHover={{ y: -5 }}
              className="bg-white shadow-md rounded-xl p-4 cursor-pointer hover:shadow-xl transition"
            >
              {/* Product Image */}
              <div
                className="relative"
                onClick={() => handleOpenProduct(product._id)}
              >
                <img
                  src={
                    product.image ||
                    product.thumbnail ||
                    product.images?.[0] ||
                    "https://via.placeholder.com/300?text=No+Image"
                  }
                  alt={product.title}
                  className="h-52 w-full object-cover rounded-lg"
                />

                {/* Remove from Wishlist */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(toggleWishlist(product));
                  }}
                  className="absolute top-2 right-2 bg-white/80 px-2 py-1 rounded-full shadow"
                >
                  ❌
                </button>
              </div>

              <h3 className="font-semibold text-lg mt-3">{product.title}</h3>

              <p className="text-green-600 text-lg font-bold mt-1">
                ₹{product.price}
              </p>

              {/* Add to Cart */}
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
              >
                {inCart ? "Already in Cart" : "Add to Cart"}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
