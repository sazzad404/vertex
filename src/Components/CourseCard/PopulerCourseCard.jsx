import React from "react";
import { FaStar, FaUserTie, FaDollarSign } from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { motion } from "framer-motion"; // ✅ import motion
import { Link } from "react-router";

const PopulerCourseCard = ({ populer }) => {
  const {
    skillName,
    providerName,
    skillId,
    price,
    rating,
    description,
    image,
    category,
  } = populer;

  return (
    <Link to={`/coursedetails/${skillId}`}>
      <motion.div
        className="bg-white p-4 shadow-lg rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
        initial={{ opacity: 0, y: 50 }} // fade in + slide up start
        whileInView={{ opacity: 1, y: 0 }} // visible state
        viewport={{ once: true }} // animation only once
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={image}
            alt={skillName}
            className="w-full h-full object-cover rounded-2xl transform hover:scale-110 transition-transform duration-500"
          />
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            <MdCategory className="text-sm" />
            {category}
          </span>
        </div>

        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-800 mb-1">{skillName}</h2>
          <p className="text-sm text-gray-500 mb-2 flex items-center gap-1">
            <FaUserTie className="text-indigo-500" /> {providerName}
          </p>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center text-yellow-400">
              <FaStar className="mr-1" />
              <span className="text-gray-700 font-medium">{rating}</span>
            </div>
            <div className="flex items-center text-indigo-600 font-semibold">
              <FaDollarSign className="mr-1" />
              {price}
            </div>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2">{description}</p>

          <button className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 font-semibold">
            Enroll Now
          </button>
        </div>
      </motion.div>
    </Link>
  );
};

export default PopulerCourseCard;
