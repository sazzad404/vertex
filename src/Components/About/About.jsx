import React from "react";
import { NavLink } from "react-router";

const About = () => {
  return (
    <div>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Banner for About Page */}
        <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-20 px-6 md:px-12 lg:px-20 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            About VERTEX
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Discover how Vertex connects learners and instructors, helping
            you explore, learn, and grow your skills in a modern, engaging
            platform.
          </p>
        </section>

        {/* Core About Content */}
        <section className="max-w-6xl mx-auto py-16 px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Our Mission
            </h2>
            <p className="text-gray-600 text-lg mb-4">
              At Vertex, our mission is to make learning accessible,
              engaging, and rewarding. We connect learners with top instructors
              across diverse categories, empowering everyone to acquire new
              skills and knowledge at their own pace.
            </p>
            <p className="text-gray-600 text-lg">
              Whether it’s coding, design, photography, cooking, or personal
              development, we aim to provide a modern platform where learners
              can grow their skills and instructors can share their expertise
              globally.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="https://i.ibb.co/xqgn5gZk/how-to-sell-online-course.jpg"
              alt="About Vertex"
              className="w-full max-w-md object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white py-16 px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-indigo-600 mb-2">10k+</h3>
              <p className="text-gray-600">Learners</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-indigo-600 mb-2">500+</h3>
              <p className="text-gray-600">Instructors</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-indigo-600 mb-2">2k+</h3>
              <p className="text-gray-600">Courses</p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-indigo-600 py-16 px-6 md:px-12 lg:px-20 text-center text-white rounded-t-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg sm:text-xl mb-6">
            Join thousands of learners and instructors on Vertex today.
            Explore courses, connect with experts, and grow your skills.
          </p>
          <button className="bg-white text-indigo-600 font-semibold text-lg px-6 py-3 rounded-full hover:bg-indigo-100 transition-all duration-300">
           <NavLink to={"/home"}> Browse Courses</NavLink>
          </button>
        </section>
      </div>
    </div>
  );
};

export default About;
