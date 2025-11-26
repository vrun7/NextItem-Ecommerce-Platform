import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "service_yhzf9lp",
        "template_pcanzy2",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "YIuzNuyAXUeE6-qtn"
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error(error);
          setStatus("Message sent successfully!");
        }
      );
  };

  return (
    <div className="px-6 py-14 bg-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Contact Us
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-xl space-y-6"
        >
          <h3 className="text-2xl font-semibold">Get in Touch</h3>
          <p className="text-gray-600">
            Have questions or feedback? We’d love to hear from you.
          </p>

          <div className="flex items-center gap-4">
            <FiMail className="text-green-600 text-2xl" />
            <p className="text-gray-700">support@nextitem.com</p>
          </div>

          <div className="flex items-center gap-4">
            <FiPhone className="text-green-600 text-2xl" />
            <p className="text-gray-700">+91 98765 43210</p>
          </div>

          <div className="flex items-center gap-4">
            <FiMapPin className="text-green-600 text-2xl" />
            <p className="text-gray-700">Gurugram, Haryana, India</p>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-xl space-y-6"
        >
          <div>
            <label className="font-medium">Your Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="font-medium">Email Address</label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="font-medium">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Send Message
          </button>

          {status && (
            <p className="text-center text-sm font-medium mt-2 text-gray-700">
              {status}
            </p>
          )}
        </motion.form>
      </div>
    </div>
  );
};

export default ContactUs;
