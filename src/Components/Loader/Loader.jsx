// RocketLoader.jsx
import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm z-50">
      {/*  */}
      <motion.div
        className="w-16 h-16"
        animate={{ y: [-50, -300],  }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <img
          src="https://i.ibb.co/rK2FX8g8/removebg-preview.png"
          alt="Rocket"
          className=" w-2000 h-full "
        />
      </motion.div>

      {/* Smoke / trail */}
      <motion.div
        className="w-6 h-6 mt-4 rounded-full bg-gradient-to-t from-orange-400 to-red-500 opacity-70"
        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0.3, 0.7] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />

      {/* Loading Text */}
      <motion.p
        className="mt-6 text-gray-800 font-semibold text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: "mirror" }}
      >
        Launching your course...
      </motion.p>
    </div>
  );
};

export default Loader;
