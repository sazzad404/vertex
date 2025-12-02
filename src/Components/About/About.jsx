import React, { useEffect } from "react";
import { NavLink } from "react-router";
import { motion } from "framer-motion";

const About = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-28 px-6 md:px-12 lg:px-20 text-center"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg"
        >
          About VERTEX
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90"
        >
          Discover how Vertex connects learners and instructors, helping you
          explore, learn, and grow your skills in a modern, engaging platform.
        </motion.p>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto py-20 px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
            Our Mission
          </h2>
          <p className="text-gray-600 text-lg mb-4">
            At Vertex, our mission is to make learning accessible, engaging, and
            rewarding. We connect learners with top instructors across diverse
            categories, empowering everyone to acquire new skills at their own
            pace.
          </p>
          <p className="text-gray-600 text-lg">
            Whether it’s coding, design, photography, cooking, or personal
            development, we provide a modern platform where learners can grow
            and instructors can share their expertise globally.
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex justify-center"
        >
          <img
            src="https://i.ibb.co/xqgn5gZk/how-to-sell-online-course.jpg"
            alt="About Vertex"
            className="w-full max-w-md object-cover rounded-2xl shadow-2xl"
          />
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
        className="bg-white py-16 px-6 md:px-12 lg:px-20"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { num: "10k+", label: "Learners" },
            { num: "500+", label: "Instructors" },
            { num: "2k+", label: "Courses" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="transition-transform duration-300"
            >
              <h3 className="text-4xl font-bold text-indigo-600 mb-2">
                {stat.num}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
        className="bg-indigo-600 py-20 px-6 md:px-12 lg:px-20 text-center text-white rounded-t-3xl"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Start Learning?
        </h2>
        <p className="text-lg sm:text-xl mb-6 max-w-2xl mx-auto">
          Join thousands of learners and instructors on Vertex today. Explore
          courses, connect with experts, and grow your skills.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white text-indigo-600 font-semibold text-lg px-8 py-4 rounded-full hover:bg-indigo-100 transition-all duration-300"
        >
          <NavLink to={"/home"}> Browse Courses </NavLink>
        </motion.button>
      </motion.section>
    </div>
  );
};

export default About;
