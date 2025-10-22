import React, { useEffect, useState } from "react";
import { FaStar, FaUserGraduate } from "react-icons/fa";

const TopRatedProviders = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    fetch("/providers.json") // public folder e providers.json file rakhbe
      .then((res) => res.json())
      .then((data) => setProviders(data))
      .catch((err) => console.error("Failed to load data:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-16 px-5">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
        🌟 Top Rated Providers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {providers.map((provider, index) => (
          <div
            key={provider.id}
            className="relative bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={provider.image}
                alt={provider.name}
                className="w-full h-52 object-cover group-hover:scale-110 transition-all duration-700"
              />
            </div>

            {/* Badge */}
            <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-sm font-semibold rounded-full shadow-md">
              #{index + 1} Top
            </span>

            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {provider.name}
              </h3>
              <p className="text-gray-500 text-sm mb-2">{provider.expertise}</p>

              <div className="flex justify-center items-center gap-2 mb-2">
                <FaStar className="text-yellow-500" />
                <span className="font-medium text-gray-700">
                  {provider.rating}
                </span>
              </div>

              <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
                <FaUserGraduate />
                <span>{provider.students} students</span>
              </div>

            
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedProviders;
