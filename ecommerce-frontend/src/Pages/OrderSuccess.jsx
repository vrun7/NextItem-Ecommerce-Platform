import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import truckpng from "../assets/truck.png";
import parcelBox from "../assets/parcel.png";

// Fireworks Component
const Fireworks = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`firework firework-${i}`}></div>
      ))}
    </div>
  );
};

const OrderSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const sound = new Audio("/sounds/success-chime-01.mp3");
    sound.volume = 0.5;
    sound.play();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 relative px-4 overflow-hidden">

      <Fireworks />

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-green-700 mb-2 z-10"
      >
        Order Placed Successfully!
      </motion.h1>

      {/* SUBTITLE */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-700 text-lg mb-6 z-10"
      >
        Your order will be delivered in 3–5 days 🚚✨
      </motion.p>

      {/* 📦 PARCEL SHAKE ANIMATION */}
      <motion.img
        src={parcelBox}
        alt="parcel"
        className="w-40 mb-6 drop-shadow-xl z-10"
        animate={{
          y: [0, -8, 0, 4, 0],
          rotate: [-2, 2, -2, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
        }}
      />

      {/* BUTTONS */}
      <div className="flex gap-4 z-10">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/shop")}
          className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-700 transition font-semibold"
        >
          Continue Shopping
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/track-order")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition font-semibold"
        >
          Track Order
        </motion.button>
      </div>
    </div>
  );
};

export default OrderSuccess;
