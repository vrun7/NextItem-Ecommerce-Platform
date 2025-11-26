import React, { useState } from "react";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";
import { addOrder } from "../redux/orderSlice"; // ✅ NEW
import { toast } from "react-toastify";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pincode: "",
    city: "",
    state: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateFields = () => {
    for (const key in form) {
      if (!form[key].trim()) {
        toast.error("All fields must be filled.");
        return false;
      }
    }
    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = () => {
    if (!validateFields()) return;

    // Create order object
    const orderData = {
      id: Date.now(),
      name: form.name,
      address: form.address,
      items: cartItems,
      total,
      paymentMethod,
      date: new Date().toISOString(),
      expiry: Date.now() + 24 * 60 * 60 * 1000, // ⏳ auto-remove after 24 hrs
    };

    // Save to Redux
    dispatch(addOrder(orderData));

    // Save last order for OrderSuccess display
    localStorage.setItem("lastOrder", JSON.stringify(orderData));

    // Clear cart
    dispatch(clearCart());

    toast.success("Order placed!");

    setTimeout(() => navigate("/order-success"), 800);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">

            {/* Shipping */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="input-box" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="input-box" />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Email Address" className="input-box" />
                <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="Pincode" className="input-box" />
                <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="input-box" />
                <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="input-box" />
              </div>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                className="input-box mt-4 w-full"
                placeholder="Full Address"
                rows="3"
              ></textarea>
            </div>

            {/* Payment */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

              <label className="flex items-center gap-3 mb-2">
                <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                Cash On Delivery (COD)
              </label>

              <label className="flex items-center gap-3">
                <input type="radio" name="payment" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} />
                Credit / Debit Card
              </label>
            </div>
          </div>

          {/* SUMMARY */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-lg h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            {cartItems.map((item) => (
              <div key={item._id} className="flex justify-between mb-2 text-gray-700">
                <p>{item.title} (x{item.qty})</p>
                <p className="font-semibold">₹{item.price * item.qty}</p>
              </div>
            ))}

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg mb-6">
              <p>Total Amount</p>
              <p>₹{total}</p>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full bg-green-600 text-white py-3 rounded-xl text-lg hover:bg-green-700 transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;
