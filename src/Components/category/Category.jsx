import React, { useState } from "react";
import CourseCard from "../CourseCard/CourseCard";
import { motion, AnimatePresence } from "framer-motion";

const Category = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(data.map((item) => item.category))];

  const filteredData =
    selectedCategory === "All"
      ? data
      : data.filter((item) => item.category === selectedCategory);

  return (
    <div className="flex flex-col mb-10 justify-center items-center">
      <h2 className="text-2xl font-bold mb-5">Category</h2>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full border font-medium transition ${
              selectedCategory === cat
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Filtered Courses */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        layout
      >
        <AnimatePresence>
          {filteredData.map((item, index) => (
            <motion.div
              key={item.skillId}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CourseCard data={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Category;
