// CourseDetails.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { Link, useLoaderData, useParams } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "animate.css";
import HowItWorks from "../HowItWorks/HowitWorks";

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import BookSession from "../BookSession/BookSession";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const CourseDetails = () => {
  const [course, setCourse] = useState({});
  const data = useLoaderData();
  const { skillId } = useParams();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const courseDetails = data.find(
      (singledata) => singledata.skillId == skillId
    );
    setCourse(courseDetails);
  }, [data, skillId]);

  const feedbacks = [
    { name: "John Doe", rating: 5, comment: "Amazing course! Learnt so much." },
    {
      name: "Jane Smith",
      rating: 4,
      comment: "Instructor was clear and friendly.",
    },
    { name: "Michael Brown", rating: 5, comment: "Perfect for beginners!" },
    {
      name: "Emily Johnson",
      rating: 4,
      comment: "Enjoyed the course content.",
    },
  ];

  // Chart data based on feedback ratings
  const chartData = {
    labels: feedbacks.map((fb) => fb.name),
    datasets: [
      {
        label: "Ratings",
        data: feedbacks.map((fb) => fb.rating),
        backgroundColor: "rgba(79, 70, 229, 0.7)",
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
      title: { display: true, text: "Student Ratings", font: { size: 18 } },
    },
    scales: {
      y: { beginAtZero: true, max: 5, ticks: { stepSize: 1 } },
    },
    animation: { duration: 1000 },
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 py-16 px-6 md:px-12 flex flex-col justify-center items-center">
      {/* Course Header */}
      <motion.div
        className="max-w-6xl w-full flex flex-col md:flex-row bg-white/60 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Image Section */}
        <div className="md:w-1/2 relative">
          <motion.img
            src={course.image}
            alt={course.skillName}
            className="w-full h-80 md:h-full object-cover"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <h2 className="absolute bottom-5 left-6 text-white text-3xl font-semibold drop-shadow-lg">
            {course.skillName}
          </h2>
        </div>

        {/* Details Section */}
        <motion.div
          className="md:w-1/2 p-8 flex flex-col justify-between"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {course.skillName}
            </h2>

            {/* Provider Info */}
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={course.providerImage}
                alt={course.providerName}
                className="w-16 h-16 rounded-full object-cover shadow-lg"
              />
              <div>
                <p className="text-gray-700">
                  Provided by{" "}
                  <span className="font-semibold text-indigo-600">
                    {course.providerName}
                  </span>
                </p>
                <p className="text-gray-500 text-sm">{course.providerEmail}</p>
                {course.providerProfile && (
                  <a
                    href={course.providerProfile}
                    target="_blank"
                    className="text-indigo-500 text-sm underline"
                  >
                    View Profile
                  </a>
                )}
              </div>
            </motion.div>

            {/* Rating */}
            <div className="flex items-center gap-2 text-yellow-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < Math.floor(course.rating)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
              <span className="ml-2 text-gray-700 text-sm">
                {course.rating} / 5 Rating
              </span>
            </div>

            {/* Course Info */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <p className="text-gray-700 font-medium">
                Category:{" "}
                <span className="text-gray-900">{course.category}</span>
              </p>
              <p className="text-gray-700 font-medium">
                Slots:{" "}
                <span className="text-gray-900">{course.slotsAvailable}</span>
              </p>
              <p className="text-gray-700 font-medium">
                Price:{" "}
                <span className="text-blue-700 font-bold text-lg">
                  ${course.price}
                </span>
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              {course.description}
            </p>

            <div className="flex gap-3">
              <button className="w-1/2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
                Enroll Now
              </button>
              <Link
                to={"/home"}
                className="w-1/2 text-center bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all shadow-md hover:shadow-lg"
              >
                Go Back
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Chart Section  */}
      <motion.div
        className="mt-12 w-full max-w-5xl bg-white/60 backdrop-blur-lg rounded-3xl p-8 shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center animate__animated animate__fadeIn">
          📊 Student Ratings Overview
        </h2>
        <Bar data={chartData} options={chartOptions} />
      </motion.div>

      {/* Feedback Sectionn  */}
      <motion.div
        className="mt-8 w-full max-w-5xl bg-white/60 backdrop-blur-lg rounded-3xl p-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center animate__animated animate__fadeIn">
          💬 Student Feedback
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={20}
          loop
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
        >
          {feedbacks.map((fb, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="bg-indigo-50 p-6 mb-2 text-center justify-center items-center rounded-2xl flex flex-col gap-2 animate__animated animate__fadeInUp"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${
                        i < fb.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-gray-700 font-semibold">{fb.name}</span>
                </div>
                <p className="text-gray-600 text-sm">{fb.comment}</p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* How It Works / Journey */}
      <motion.div className="mt-16 w-full">
        <HowItWorks />
      </motion.div>
      <BookSession></BookSession>
    </main>
  );
};

export default CourseDetails;
