import React, { useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginWithBackground = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Logged in successfully!");
    setForm({ email: "", password: "" });
  };

  return (
    <div className="relative w-screen h-screen flex justify-center items-center overflow-hidden">
      {/* -----------------------------
        Background Image
        এখানে তোমার দেওয়া image link বসানো হয়েছে
      ------------------------------- */}
      <div
        className="absolute w-full h-full  object-cover bg-center z-0"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/B2cGVhgL/pexels-josh-hild-1270765-2448749.jpg')",
        }}
      />

      {/* Overlay (darken + blur) */}
      <div className="absolute w-full h-full bg-black/40 backdrop-blur-sm z-5"></div>

      {/* Form Container */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>
      </motion.div>

      {/* Toast Notification */}
      <ToastContainer position="top-center" />
    </div>
  );
};

export default LoginWithBackground;
