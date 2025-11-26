import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../redux/cartSlice";
import { motion, AnimatePresence } from "framer-motion"; // 🪄 animation

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items || []);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-20">
      <h2 className="text-center text-4xl font-extrabold mb-10 tracking-wide text-gray-800">
        Your Cart
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">🛒 Your cart is empty.</p>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          {/* 🧺 Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-green-600 font-bold">₹{item.price}</p>
                    <p className="text-sm text-yellow-500">⭐ {item.rating}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-lg mr-4">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item._id))}
                      className="bg-gray-300 hover:bg-gray-400 w-7 h-7 flex items-center justify-center rounded-md"
                    >
                      -
                    </button>

                    <span className="text-lg font-medium w-6 text-center">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item._id))}
                      className="bg-gray-300 hover:bg-gray-400 w-7 h-7 flex items-center justify-center rounded-md"
                    >
                      +
                    </button>
                  </div>

                  {/* 🗑️ Remove Button */}
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="text-red-600 hover:text-red-700 font-semibold text-sm"
                  >
                    Remove
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <button
                onClick={() => dispatch(clearCart())}
                className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* 🧾 Order Summary */}
          <div className="bg-white shadow-md rounded-xl p-6 h-fit">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Order Summary
            </h3>

            <div className="flex justify-between mb-2 text-gray-700">
              <span>Total Items:</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="flex justify-between mb-2 text-gray-700">
              <span>Subtotal:</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-700">
              <span>Shipping:</span>
              <span>₹{totalPrice > 500 ? 0 : 49}</span>
            </div>

            <hr className="mb-4" />

            <div className="flex justify-between font-bold text-lg text-gray-800">
              <span>Total:</span>
              <span>
                ₹{(totalPrice + (totalPrice > 500 ? 0 : 49)).toFixed(2)}
              </span>
            </div>

           <button
  onClick={() => navigate("/checkout")}
  className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
>
  Proceed to Checkout
</button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
