import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl px-10 py-12"
      >
        <h1 className="text-4xl font-extrabold text-center text-gray-800">
          About <span className="text-green-600">NextItem</span>
        </h1>

        <p className="text-gray-600 text-center mt-3 text-lg">
          Your trusted, modern, minimal shopping experience.
        </p>

        <div className="mt-10 space-y-6 text-gray-700 leading-7 text-lg">
          <p>
            <strong className="text-green-600">NextItem</strong> is built with one simple idea:
            make online shopping smooth, fast and enjoyable. Our goal is to bring
            together quality products, clean design, and a frictionless buying experience.
          </p>

          <p>
            We focus on simplicity. Every feature — search, wishlist, cart, checkout — is
            designed to feel natural and effortless. No clutter. No confusion. Just a
            modern shopping flow tailored for everyone.
          </p>

          <p>
            From beauty essentials to furniture and groceries, our catalog is built to
            cater to different lifestyles. The platform adapts to your preferences and 
            helps you discover products you actually care about.
          </p>

          <p>
            <strong>NextItem</strong> is created by a passionate developer focusing on
            clean UI, smooth UX, and full-stack optimization. Every detail is built with
            performance and user experience in mind.
          </p>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-700 text-lg">
            Thank you for being part of our journey.  
            <br />
            Let’s shop smart. Let’s shop better.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
