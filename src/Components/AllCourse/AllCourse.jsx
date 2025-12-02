import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router-dom";
import { motion } from "framer-motion";
import CourseCard from "../CourseCard/CourseCard";
import { ChevronDown } from "lucide-react";

const AllCourses = () => {
  const data = useLoaderData();

  const courses = useMemo(() => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.courses)) return data.courses;
    if (Array.isArray(data?.data)) return data.data;
    return [];
  }, [data]);

  // Loading & Empty States
  if (!data || courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        {!data ? (
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
        ) : (
          <>
            <div className="text-gray-400 text-8xl mb-6">No courses</div>
            <p className="text-text-2xl text-gray-500">No courses available right now.</p>
          </>
        )}
      </div>
    );
  }

  // Sorting State
  const [sortBy, setSortBy] = useState("default");

  // Sorting Logic
  const sortedCourses = useMemo(() => {
    const sorted = [...courses];

    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "newest":
        return sorted.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
      case "popular":
        return sorted.sort((a, b) => (b.enrolled || b.students || 0) - (a.enrolled || a.students || 0));
      default:
        return sorted; // default order from backend
    }
  }, [courses, sortBy]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const totalPages = Math.ceil(sortedCourses.length / itemsPerPage);

  const currentCourses = sortedCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animation Variants
  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header + Sorting */}
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-extrabold text-gray-900"
        >
          All Premium Courses
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 mt-4"
        >
          Choose from {courses.length}+ expert-led courses
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 140 }}
          transition={{ delay: 0.4 }}
          className="h-1 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto mt-6 rounded-full"
        />
      </div>

      {/* Sorting Dropdown - সুপার জোস্স */}
      <div className="flex justify-end mb-10">
        <div className="relative inline-block">
          <motion.select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1); // reset to first page
            }}
            className="appearance-none bg-white border border-gray-300 rounded-xl px-6 py-3 pr-12 text-gray-700 font-medium focus:outline-none focus:ring-4 focus:ring-purple-200 cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <option value="default">Sort by: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest First</option>
            <option value="popular">Most Popular</option>
          </motion.select>

          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Course Grid */}
      <motion.div
        key={currentPage + sortBy} // re-trigger animation on sort/page change
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {currentCourses.map((course) => (
          <motion.div key={course._id || course.skillId} variants={item}>
            <CourseCard data={course} />
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-16">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
          >
            Previous
          </button>

          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  currentPage === i + 1
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-110"
                    : "bg-gray-200 hover:bg-purple-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default AllCourses;