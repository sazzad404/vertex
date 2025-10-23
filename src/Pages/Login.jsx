import React, { use, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { FaRegEye } from "react-icons/fa";

import { FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [view, setView] = useState(false);
  const emailRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  console.log(location);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { LoginUser, forgotPassword } = use(AuthContext);

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;

    const password = form.password.value;
    LoginUser(email, password)
      .then((result) => {
        const user = result.user;

        console.log(user);
        navigate(`${location.state ? location.state : "/home"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        // const errorMessage = error.message;
        // console.log(errorMessage);
        setError(errorCode);
      });
  };
  const handleForgotPassword = () => {
    // console.log("forgot pas", emailRef.current);
    const email = emailRef.current.value;
    forgotPassword(email)
      .then((result) => {
        console.log(result);
        alert("check your mail");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleView = () => {
    // console.log("Clickkk");
    setView(!view);
  };

  return (
    <div className="relative w-screen h-screen flex justify-center items-center overflow-hidden">
      <div
        className="absolute w-full h-full  object-cover bg-center z-0"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/B2cGVhgL/pexels-josh-hild-1270765-2448749.jpg')",
        }}
      />

      <div className="absolute w-full h-full bg-black/40 backdrop-blur-sm z-5"></div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Login
        </h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            ref={emailRef}
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type={`${view ? "text" : "password"}`}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {/* viewww */}
          {view ? (
            <FaRegEyeSlash
              size={24}
              className="relative bottom-13 cursor-pointer left-88"
              onClick={handleView}
            />
          ) : (
            <FaRegEye
              size={24}
              className="relative bottom-13 cursor-pointer left-88"
              onClick={handleView}
            />
          )}

          <p onClick={handleForgotPassword} className="text-end cursor-pointer">
            Forgot password?
          </p>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>
          <p className="font-semibold">
            Don't have an account?{" "}
            <Link
              to={"/auth/register"}
              className="hover:text-indigo-800 text-indigo-600 cursor-pointer transition-colors duration-300 underlineellow-400"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </motion.div>

      {/* Toast Notification */}
      <ToastContainer position="top-center" />
    </div>
  );
};

export default Login;
