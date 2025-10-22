import React from "react";
import { motion } from "framer-motion";
import {
  FaUserPlus,
  FaBookOpen,
  FaPlayCircle,
  FaCertificate,
} from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Create Your Account",
    description:
      "Sign up for free and build your learning profile within seconds. Start exploring thousands of top-rated courses.",
    icon: <FaUserPlus className="text-indigo-600 text-4xl" />,
  },
  {
    id: 2,
    title: "Choose a Course",
    description:
      "Browse through a variety of courses by category, provider, or skill level. Pick what suits your goal.",
    icon: <FaBookOpen className="text-purple-600 text-4xl" />,
  },
  {
    id: 3,
    title: "Start Learning",
    description:
      "Watch interactive video lessons, practice with exercises, and follow expert guidance step-by-step.",
    icon: <FaPlayCircle className="text-pink-500 text-4xl" />,
  },
  {
    id: 4,
    title: "Earn Your Certificate",
    description:
      "After completing a course, get an industry-recognized certificate to showcase your skills.",
    icon: <FaCertificate className="text-yellow-500 text-4xl" />,
  },
];

const HowItWorks = () => {
  return (
    <div
      className="py-20 bg-gradient-to-b "
      id="how-it-works"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🚀 How It Works
        </motion.h2>
        <p className="text-gray-600 mb-16 text-lg">
          Learn how our platform helps you achieve your learning goals
          step-by-step.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl p-8 transition-all duration-300 border border-gray-100 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-indigo-50 rounded-full p-5 mb-5">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm">{step.description}</p>
              <span className="absolute top-3 left-5 text-sm font-bold text-indigo-400 opacity-30">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
