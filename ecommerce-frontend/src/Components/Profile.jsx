import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUserEdit } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiCamera } from "react-icons/fi";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

const Profile = () => {
  const getStoredUser = () =>
    JSON.parse(localStorage.getItem("user")) || {
      name: "Guest User",
      email: "guest@example.com",
      avatar: DEFAULT_AVATAR,
    };

  const [user, setUser] = useState(getStoredUser());
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(getStoredUser());

  // 🔥 Auto-update profile when someone logs in on this tab or another tab
  useEffect(() => {
    const syncUser = () => {
      const updatedUser = getStoredUser();
      setUser(updatedUser);
      setFormData(updatedUser);
    };

    window.addEventListener("storage", syncUser);

    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem("user", JSON.stringify(formData));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData(user);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md text-center relative"
      >
        {/* Avatar */}
        <div className="relative mx-auto w-32 h-32 mb-6">
          <img
            src={formData.avatar || DEFAULT_AVATAR}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-green-500 shadow-md"
          />

          {/* Avatar Upload */}
          <label className="absolute bottom-1 right-2 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700 transition-all">
            <FiCamera />
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (e) =>
                    setFormData({ ...formData, avatar: e.target.result });
                  reader.readAsDataURL(file);
                }
              }}
            />
          </label>
        </div>

        {/* Name */}
        {isEditing ? (
          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="border-2 border-green-400 rounded-lg px-3 py-2 text-center w-full mb-3 outline-none focus:ring-2 focus:ring-green-500"
          />
        ) : (
          <h2 className="text-2xl font-bold text-gray-800 mb-1 flex items-center justify-center gap-2">
            <FaUserEdit className="text-green-600" />
            {user.name}
          </h2>
        )}

        {/* Email */}
        {isEditing ? (
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="border-2 border-green-400 rounded-lg px-3 py-2 text-center w-full mb-5 outline-none focus:ring-2 focus:ring-green-500"
          />
        ) : (
          <p className="text-gray-600 flex items-center justify-center gap-2 mb-5">
            <MdEmail className="text-green-600" /> {user.email}
          </p>
        )}

        {/* Buttons */}
        {isEditing ? (
          <div className="flex justify-center gap-4">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Save
            </button>

            <button
              onClick={handleCancel}
              className="bg-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition shadow-md"
          >
            Edit Profile
          </button>
        )}
      </motion.div>
    </div>
  );
};

export default Profile;
