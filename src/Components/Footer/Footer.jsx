import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <section className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8">
          {/* Logo and Description */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 lg:pr-4">
            <img
              className="w-auto h-9 mb-5"
              src="https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg"
              alt="Logo"
            />
            <p className="text-gray-400 text-base leading-relaxed">
              Accelerate your career with the guidance of the right mentor,
              learn faster, and achieve your goals with confidence.
            </p>

            {/* Social Icons (external) */}
            <ul className="flex items-center space-x-3 mt-7">
              {/* Facebook */}
              <li>
                <a
                  href="https://www.facebook.com/sazzadhossain444"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex items-center justify-center w-8 h-8 bg-gray-800 rounded-full hover:bg-indigo-600 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.7-3.9 1 0 2 .1 2.3.1v2.6H15c-1.2 0-1.6.8-1.6 1.6V12H18l-.5 3h-3v7A10 10 0 0 0 22 12" />
                  </svg>
                </a>
              </li>

              {/* YouTube */}
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex items-center justify-center w-8 h-8 bg-gray-800 rounded-full hover:bg-indigo-600 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21.8 8.2s-.2-1.5-.8-2.1c-.7-.8-1.5-.8-1.9-.9C16.3 5 12 5 12 5h0s-4.3 0-7.1.2c-.4 0-1.3.1-1.9.9-.6.6-.8 2.1-.8 2.1S2 9.8 2 11.5v1c0 1.7.2 3.3.2 3.3s.2 1.5.8 2.1c.7.8 1.7.8 2.1.9 1.5.1 6.9.2 6.9.2s4.3 0 7.1-.2c.4 0 1.2-.1 1.9-.9.6-.6.8-2.1.8-2.1s.2-1.6.2-3.3v-1c0-1.7-.2-3.3-.2-3.3zM10 14.7V8.8l5.4 2.9-5.4 3z" />
                  </svg>
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-center w-8 h-8 bg-gray-800 rounded-full hover:bg-indigo-600 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm4.8-8.8a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z" />
                  </svg>
                </a>
              </li>

              {/* LinkedIn */}
              <li>
                <a
                  href="https://www.linkedin.com/in/md-sazzad-hasan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-center w-8 h-8 bg-gray-800 rounded-full hover:bg-indigo-600 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.49a2.5 2.5 0 0 0-.02-4.99zM3 9h4v12H3zm7 0h3.6v1.7h.1a4 4 0 0 1 3.6-2c3.9 0 4.6 2.6 4.6 6v6H17v-5.3c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H10z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links (internal) */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-gray-400">
              Pages
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  profile
                </Link>
              </li>
              <li>
                <Link to="/all-course" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  All Course 
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  Check out
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links (internal) */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-gray-400">
              Help
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/support" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link to="/delivery" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  Delivery Details
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-indigo-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 lg:pl-4">
            <p className="text-sm font-semibold tracking-widest uppercase text-gray-400">
              Subscribe to newsletter
            </p>
            <form className="mt-5">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-md bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full mt-3 py-3 bg-indigo-600 rounded-md text-white font-semibold hover:bg-indigo-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="mt-10 border-gray-700" />
        <p className="text-center text-gray-500 text-sm mt-5">
          © 2025 Postcraft. All Rights Reserved.
        </p>
      </div>
    </section>
  );
};

export default Footer;
