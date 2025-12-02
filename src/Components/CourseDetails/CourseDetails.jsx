// CourseDetails.jsx
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { Link, useLoaderData, useParams } from "react-router-dom";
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
  const data = useLoaderData();
  const { skillId } = useParams();

  const [course, setCourse] = useState(null);

  // Always go top when entering details page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Resolve course by skillId safely (supports different data shapes)
  useEffect(() => {
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data?.courses)
      ? data.courses
      : Array.isArray(data?.data)
      ? data.data
      : [];

    const found =
      list.find((item) => String(item?.skillId) === String(skillId)) ||
      list.find((item) => String(item?._id) === String(skillId)) ||
      null;

    setCourse(found);
  }, [data, skillId]);

  const feedbacks = useMemo(
    () => [
      {
        name: "John Doe",
        rating: 5,
        comment: "Amazing course! Learnt so much.",
      },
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
    ],
    []
  );

  // Chart data based on feedback ratings
  const chartData = useMemo(
    () => ({
      labels: feedbacks.map((fb) => fb.name),
      datasets: [
        {
          label: "Ratings",
          data: feedbacks.map((fb) => fb.rating),
          backgroundColor: "rgba(79, 70, 229, 0.7)",
          borderRadius: 8,
        },
      ],
    }),
    [feedbacks]
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true },
        title: { display: true, text: "Student Ratings", font: { size: 18 } },
      },
      scales: {
        y: { beginAtZero: true, max: 5, ticks: { stepSize: 1 } },
      },
      animation: { duration: 800 },
    }),
    []
  );

  // Loading / not found states
  if (!course) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 flex items-center justify-center px-6 md:px-12 py-24">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-xl max-w-lg w-full text-center">
          <p className="text-lg font-semibold text-gray-700 mb-3">
            Loading course…
          </p>
          <p className="text-sm text-gray-500">
            If this takes long, please go back and try again.
          </p>
          <div className="mt-6">
            <Link
              to="/home"
              className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Go Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const rating = Number(course?.rating) || 0;
  const price = Number(course?.price) || 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 pb-10 px-4 sm:px-6 lg:px-8 pt-24">
      {/* Course Header */}
      <motion.div
        className="mx-auto max-w-6xl w-full flex flex-col md:flex-row bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Image Section */}
        <div className="md:w-1/2 relative">
          <motion.img
            src={course?.image}
            alt={course?.skillName || "Course image"}
            className="w-full h-64 sm:h-80 md:h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <h2 className="absolute bottom-5 left-4 sm:left-6 text-white text-2xl sm:text-3xl font-semibold drop-shadow-lg">
            {course?.skillName}
          </h2>
        </div>

        {/* Details Section */}
        <motion.div
          className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              {course?.skillName}
            </h1>

            {/* Provider Info */}
            <div className="flex items-center gap-3 mb-5">
              {course?.providerImage && (
                <img
                  src={course?.providerImage}
                  alt={course?.providerName || "Provider"}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover shadow-lg"
                  loading="lazy"
                />
              )}
              <div>
                <p className="text-gray-700">
                  Provided by{" "}
                  <span className="font-semibold text-indigo-600">
                    {course?.providerName || "Unknown"}
                  </span>
                </p>
                {course?.providerEmail && (
                  <p className="text-gray-500 text-sm">
                    {course?.providerEmail}
                  </p>
                )}
                {course?.providerProfile && (
                  <a
                    href={course?.providerProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-500 text-sm underline"
                  >
                    View Profile
                  </a>
                )}
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
                  }
                />
              ))}
              <span className="ml-2 text-gray-700 text-sm">
                {rating} / 5 Rating
              </span>
            </div>

            {/* Course Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {course?.category && (
                <p className="text-gray-700 font-medium">
                  Category:{" "}
                  <span className="text-gray-900">{course?.category}</span>
                </p>
              )}
              <p className="text-gray-700 font-medium">
                Slots:{" "}
                <span className="text-gray-900">
                  {course?.slotsAvailable ?? "N/A"}
                </span>
              </p>
              <p className="text-gray-700 font-medium">
                Price:{" "}
                <span className="text-blue-700 font-bold text-lg">
                  {price > 0 ? `$${price.toFixed(2)}` : "Free"}
                </span>
              </p>
            </div>

            {/* Description */}
            {course?.description && (
              <p className="text-gray-600 leading-relaxed mb-6">
                {course?.description}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="w-full sm:w-1/2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
                Enroll Now
              </button>
              <Link
                to="/home"
                className="w-full sm:w-1/2 text-center bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all shadow-md hover:shadow-lg"
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              >
                Go Back
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Chart Section */}
      <motion.div
        className="mt-10 sm:mt-12 mx-auto w-full max-w-5xl bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-8 shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center animate__animated animate__fadeIn">
          📊 Student Ratings Overview
        </h2>
        <Bar data={chartData} options={chartOptions} />
      </motion.div>

      {/* Feedback Section */}
      <motion.div
        className="mt-8 mx-auto w-full max-w-5xl bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center animate__animated animate__fadeIn">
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
                className="bg-indigo-50 p-6 text-center rounded-2xl flex flex-col gap-2 animate__animated animate__fadeInUp"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < fb.rating ? "text-yellow-400" : "text-gray-300"
                      }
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
      <motion.div className="mt- w-full">
        <HowItWorks />
      </motion.div>

      <div className="mt-8">
        <BookSession />
      </div>
    </main>
  );
};

export default CourseDetails;
