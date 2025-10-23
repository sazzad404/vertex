import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand & Description */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-white">VERTEX</h2>
          <p className="text-gray-400 text-sm">
            Learn new skills, connect with experts, and grow your career.
            Join thousands of learners worldwide.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-white transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition"><FaInstagram /></a>
            <a href="#" className="hover:text-white transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-sm">
            <li><a href="/home" className="hover:text-white transition">Home</a></li>
            <li><a href="/about" className="hover:text-white transition">About</a></li>
            <li><a href="/courses" className="hover:text-white transition">Courses</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-4">Resources</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm">123 Skill Street, City, Country</p>
          <p className="text-gray-400 text-sm mt-2">Email: support@skillswap.com</p>
          <p className="text-gray-400 text-sm mt-1">Phone: +123 456 7890</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-800 text-gray-500 text-sm text-center py-4 mt-4">
        © 2025 VERTEX. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
