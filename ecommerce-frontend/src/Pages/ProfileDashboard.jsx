import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useSelector } from "react-redux";

import { FaUser, FaShoppingBag, FaHeart, FaCog } from "react-icons/fa";
import Profile from "../Components/Profile";

const tabs = [
  { id: "profile", name: "Profile", icon: <FaUser /> },
  { id: "orders", name: "Orders", icon: <FaShoppingBag /> },
  { id: "wishlist", name: "Wishlist", icon: <FaHeart /> },
  { id: "settings", name: "Settings", icon: <FaCog /> },
];

const EXPIRY_HOURS = 24;
const EXPIRY_MS = EXPIRY_HOURS * 60 * 60 * 1000;

const ProfileDashboard = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Redux
  const wishlist = useSelector((state) => state.wishlist.items || []);
  const cart = useSelector((state) => state.cart.items || []);
  const orders = useSelector((state) => state.orders.items || []);

  const now = Date.now();
  const activeOrders = orders.filter(
    (order) => order.createdAt && now - order.createdAt <= EXPIRY_MS
  );

  // settings form states
  const [newEmail, setNewEmail] = useState("");
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");

  // ---------- UPDATE EMAIL ----------
  const handleEmailUpdate = async () => {
    try {
      await axios.put(
        "http://localhost:3000/auth/update-email",
        { newEmail },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      alert("Email updated successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update email");
    }
  };

  // ---------- UPDATE PASSWORD ----------
  const handlePasswordUpdate = async () => {
    try {
      await axios.put(
        "http://localhost:3000/auth/update-password",
        {
          currentPassword: currentPass,
          newPassword: newPass,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      alert("Password updated!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update password");
    }
  };

  // ---------- DELETE ACCOUNT ----------
  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure? This cannot be undone.")) return;

    try {
      await axios.delete("http://localhost:3000/auth/delete-account", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });

      localStorage.clear();
      alert("Account deleted!");
      window.location.href = "/register";
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete account");
    }
  };

  // ---------- RENDER TABS ----------
  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;

      case "orders":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6"
          >
            <h1 className="text-3xl font-bold mb-4">My Orders</h1>

            {activeOrders.length === 0 ? (
              <p className="text-gray-600">
                You have no recent orders. Place an order from the shop.
              </p>
            ) : (
              <div className="space-y-4">
                {activeOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-xl shadow-md p-4 border border-gray-100"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-500">
                        Order ID:{" "}
                        <span className="font-mono">
                          {order.id.slice(0, 8)}
                        </span>
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <p className="font-semibold text-gray-800 mb-1">
                      {order.items.length} item
                      {order.items.length > 1 ? "s" : ""} • ₹{order.total}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">
                      {order.items.slice(0, 3).map((item) => (
                        <span
                          key={item._id}
                          className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                        >
                          {item.title}
                        </span>
                      ))}
                      {order.items.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{order.items.length - 3} more
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                      This order will disappear automatically after{" "}
                      {EXPIRY_HOURS} hours.
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        );

      case "wishlist":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6"
          >
            <h1 className="text-3xl font-bold mb-6">Wishlist ❤️</h1>

            {wishlist.length === 0 ? (
              <p className="text-gray-600">Your wishlist is empty.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.map((p) => (
                  <motion.div
                    key={p._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
                  >
                    <img
                      src={
                        p.image ||
                        p.thumbnail ||
                        p.images?.[0] ||
                        "https://via.placeholder.com/300"
                      }
                      alt={p.title}
                      className="h-40 w-full object-cover rounded-lg"
                    />
                    <h3 className="mt-3 font-semibold">{p.title}</h3>
                    <p className="text-green-600 font-bold">₹{p.price}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        );

      case "settings":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 space-y-8"
          >
            <h1 className="text-3xl font-bold mb-4">Settings</h1>

            {/* Change Email */}
            <div className="bg-white shadow-md rounded-xl p-4">
              <h2 className="text-xl font-semibold mb-3">Change Email</h2>

              <input
                type="email"
                placeholder="Enter new email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                onChange={(e) => setNewEmail(e.target.value)}
              />

              <button
                onClick={handleEmailUpdate}
                className="mt-3 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Update Email
              </button>
            </div>

            {/* Change Password */}
            <div className="bg-white shadow-md rounded-xl p-4">
              <h2 className="text-xl font-semibold mb-3">Change Password</h2>

              <input
                type="password"
                placeholder="Current password"
                className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
                onChange={(e) => setCurrentPass(e.target.value)}
              />

              <input
                type="password"
                placeholder="New password"
                className="w-full px-4 py-2 border rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
                onChange={(e) => setNewPass(e.target.value)}
              />

              <button
                onClick={handlePasswordUpdate}
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Update Password
              </button>
            </div>

            {/* Delete Account */}
            <div className="bg-red-50 shadow-md rounded-xl p-4 border border-red-300">
              <h2 className="text-xl font-semibold text-red-600 mb-2">
                Delete Account
              </h2>
              <p className="text-gray-600 text-sm mb-3">
                This action is permanent and cannot be undone.
              </p>

              <button
                onClick={handleDeleteAccount}
                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Delete My Account
              </button>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 space-y-8">
        <h2 className="text-xl font-bold">My Account</h2>

        <div className="flex flex-col gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                activeTab === tab.id
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">{renderContent()}</div>
    </div>
  );
};

export default ProfileDashboard;
