import React from "react";
import { FaStar } from "react-icons/fa"; // ⭐ from react-icons

const CourseCard = ({ data }) => {
  const {
    skillId,
    skillName,
    providerName,
    price,
    rating,
    slotsAvailable,
    image,
    category,
  } = data;

  return (
    <div className="bg-white shadow-md cursor-pointer p-4 rounded-2xl overflow-hidden  hover:shadow-lg transition duration-300">
      <img
        src={image}
        alt={skillName}
        className="w-full rounded-2xl h-48 object-center object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {skillName}
        </h3>
        <p className="text-sm text-gray-500 mb-2">By {providerName}</p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-primary font-bold text-lg">${price}</span>
          <div className="flex items-center text-yellow-500">
            <FaStar className="text-yellow-400" />
            <span className="ml-1 text-sm text-gray-700">{rating}</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 font-semibold mb-3">
          Category:{" "}
          <span className="font-medium text-gray-800">{category}</span>
        </p>

        <p className="text-sm text-gray-600 mb-4">
          Slots Available :{" "}
          <span className="font-medium text-gray-800">{slotsAvailable}</span>
        </p>

        <button className="w-full text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
