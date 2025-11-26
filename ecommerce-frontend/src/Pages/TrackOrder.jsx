import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import truckpng from "../assets/truck.png";

const TrackOrder = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-6">

      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Track Your Order 🚚
      </h1>

      <p className="text-gray-600 mb-10">
        Your package is on the way. Follow the live route below.
      </p>

      <div className="relative w-full max-w-3xl h-72">

        {/* ROUTE LINE */}
        <svg
          className="absolute top-0 left-0 w-full h-full"
          fill="none"
          stroke="#22c55e"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <motion.path
            d="M 40 260 C 120 200 200 300 300 200 C 390 120 450 260 550 180"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>

        {/* MOVING TRUCK */}
        <motion.div
          className="absolute w-16 h-16"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          style={{
            offsetPath:
              "path('M 40 260 C 120 200 200 300 300 200 C 390 120 450 260 550 180')",
          }}
        >
          <img
            src={truckpng}
            alt="truck"
            className="w-16 h-16 drop-shadow-xl"
          />
        </motion.div>

        {/* CHECKPOINTS */}
        {[40, 200, 300, 450, 550].map((x, i) => (
          <motion.div
            key={i}
            className="absolute w-5 h-5 bg-green-500 rounded-full"
            style={{ top: i % 2 === 0 ? "250px" : "200px", left: `${x}px` }}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        ))}
      </div>

      <p className="text-lg mt-10 font-medium text-green-600 animate-pulse">
        Estimated Delivery: <span className="font-bold">3–5 Days</span>
      </p>

      {/* 🟩 HOME BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="mt-10 px-6 py-3 bg-green-600 text-white rounded-xl 
                   hover:bg-green-700 transition shadow-lg"
      >
        Go to Home Page
      </button>
    </div>
  );
};

export default TrackOrder;
