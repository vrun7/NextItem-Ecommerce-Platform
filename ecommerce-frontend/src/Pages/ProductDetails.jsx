import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increaseQuantity, decreaseQuantity } from "../redux/cartSlice";
import { FiArrowLeft } from "react-icons/fi";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const cartItem = cart.find((item) => item._id === id);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">

      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-700 mb-6 hover:text-green-600 transition text-lg"
      >
        <FiArrowLeft size={22} />
        Back
      </button>

      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-cover rounded-xl shadow-lg"
          />

          {product.images && product.images.length > 0 && (
            <div className="flex gap-3 overflow-x-auto py-2">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="preview"
                  className="h-20 w-20 object-cover rounded-lg border hover:scale-110 transition cursor-pointer"
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>

          <p className="text-green-600 text-2xl font-semibold mt-2">
            ₹{product.price}
          </p>

          <p className="text-yellow-500 text-lg font-medium mt-1">
            ⭐ {product.rating}
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            {product.description}
          </p>

          <p className="mt-3 text-gray-500">
            <strong>Return Policy:</strong> {product.returnPolicy}
          </p>

          <p className="text-gray-500">
            <strong>Min Qty:</strong> {product.minimumOrderQuantity}
          </p>

          {/* Add to Cart */}
          <div className="mt-6">
            {!cartItem ? (
              <button
                onClick={() => dispatch(addToCart(product))}
                className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 transition"
              >
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center gap-6 bg-gray-100 px-4 py-3 rounded-lg shadow-inner w-max">
                <button
                  onClick={() => dispatch(decreaseQuantity(product._id))}
                  className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-md"
                >
                  -
                </button>

                <span className="text-xl font-semibold">{cartItem.qty}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(product._id))}
                  className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-md"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Reviews */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-14"
      >
        <h2 className="text-2xl font-bold text-gray-800">Customer Reviews</h2>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="space-y-4 mt-6">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="border p-4 rounded-xl shadow-sm bg-white"
              >
                <p className="font-semibold text-gray-800">
                  {review.reviewerName} — ⭐ {review.rating}
                </p>
                <p className="text-gray-600 mt-1">{review.comment}</p>
                <p className="text-gray-400 text-sm mt-1">
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mt-4">No reviews yet.</p>
        )}
      </motion.div>
    </div>
  );
};

export default ProductDetails;
