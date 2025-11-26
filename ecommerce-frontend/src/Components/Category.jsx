import React from "react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "electronics",
    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=1170&auto=format&fit=crop",
  },
  {
    name: "furniture",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1170&auto=format&fit=crop",
  },
  {
    name: "groceries",
    img: "https://images.unsplash.com/photo-1628102491629-778571d893a3?q=80&w=880&auto=format&fit=crop",
  },
  {
    name: "beauty",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=880&auto=format&fit=crop",
  },
];

const CategorySection = ({ navigate }) => {
  return (
    <div className="px-6 py-12">
      <h2 className="text-4xl font-bold text-center mb-10">
        Shop by Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {categories.map((cat) => (
          <motion.div
            key={cat.name}
            whileHover={{ scale: 1.03 }}
            className="relative h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
            onClick={() => navigate(`/shop?category=${cat.name}`)}
          >
            {/* Background Image */}
            <img
              src={cat.img}
              alt={cat.name}
              className="h-full w-full object-cover transition-all duration-700 group-hover:opacity-60 group-hover:scale-105"
            />

            {/* Fade-in Category Name */}
            <h3
              className="absolute inset-0 flex items-center justify-center 
              text-white text-3xl font-bold capitalize 
              opacity-0 group-hover:opacity-100 
              transition-all duration-500"
            >
              {cat.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
