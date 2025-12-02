import React, { useContext, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [view, setView] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const location = useLocation();
  const navigate = useNavigate();
  const { LoginUser, forgotPassword } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    const email = form.email;
    const password = form.password;

    //login 
    LoginUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate(location.state ? location.state : "/home");
      })
      .catch((error) => setError(error.code));
  };

  const handleForgotPassword = () => {
    const email = emailRef.current.value;
    if (!email) {
      toast.error("Please enter your email first!");
      return;
    }
    forgotPassword(email)
      .then(() => toast.success("Check your email to reset password!"))
      .catch(() => toast.error("Failed to send reset email!"));
  };

  const handleView = () => setView(!view);

  return (
    <div className="relative w-screen h-screen flex justify-center items-center overflow-hidden">
      <div
        className="absolute w-full h-full z-0"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/B2cGVhgL/pexels-josh-hild-1270765-2448749.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="absolute w-full h-full bg-black/50 backdrop-blur-sm z-0"></div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-md rounded-3xl p-10 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-indigo-400 mb-6">
          🔐 Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <fieldset className="flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Email
            </legend>
            <input
              type="email"
              name="email"
              ref={emailRef}
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </fieldset>

          <fieldset className="flex flex-col space-y-2 relative">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Password
            </legend>
            <input
              type={view ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {view ? (
              <FaRegEyeSlash
                size={22}
                className="absolute right-3 top-3 cursor-pointer text-white/80"
                onClick={handleView}
              />
            ) : (
              <FaRegEye
                size={22}
                className="absolute right-3 top-3 cursor-pointer text-white/80"
                onClick={handleView}
              />
            )}
          </fieldset>

          <p
            onClick={handleForgotPassword}
            className="text-sm text-right text-indigo-300 cursor-pointer hover:text-indigo-400 transition"
          >
            Forgot password?
          </p>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>

          <p className="text-center font-semibold text-white/80">
            Don't have an account?{" "}
            <Link
              to="/auth/register"
              className="text-indigo-400 hover:text-indigo-300 underline transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </motion.div>

      {/* Toast */}
      <ToastContainer position="top-center" />
    </div>
  );
};

export default Login;
