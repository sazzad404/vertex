// Error.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";


const Error = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-red-100 via-red-200 to-red-300 px-6">
      <motion.h1
        className="text-9xl font-extrabold text-red-600 mb-6"
        animate={{ rotate: [0, 10, -10, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        404
      </motion.h1>

      <motion.p
        className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Oops! Page Not Found
      </motion.p>

      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <Link
          to="/home"
          className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-lg hover:bg-red-700 transition-all"
        >
          Go Back Home
        </Link>
      </motion.div>

      {/* Floating particles / animation */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        <div
          className="w-4 h-4 bg-red-400 rounded-full absolute animate-bounce"
          style={{ top: "10%", left: "20%" }}
        ></div>
        <div
          className="w-3 h-3 bg-red-500 rounded-full absolute animate-bounce"
          style={{ top: "40%", left: "70%" }}
        ></div>
        <div
          className="w-2 h-2 bg-red-600 rounded-full absolute animate-bounce"
          style={{ top: "70%", left: "50%" }}
        ></div>
      </motion.div>
    </div>
  );
};

export default Error;
