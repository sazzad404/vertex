import React from "react";
import { motion } from "framer-motion";

const LoaderCircle = () => {
  return (
    <div className="flex items-center justify-center h-[80vh] bg-base-200">
      <div className="relative flex items-center justify-center">
        <motion.div
          className="w-16 h-16 border-4 border-dashed border-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        ></motion.div>
        <motion.span
          className="absolute text-lg font-semibold text-primary"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          Loading...
        </motion.span>
      </div>
    </div>
  );
};

export default LoaderCircle;
