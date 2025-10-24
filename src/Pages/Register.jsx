import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Register = () => {
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    photo: "",
  });
  const [view, setView] = useState(false);

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  const navigate = useNavigate();

  const {
    createUser,
    setUser,
    updateUser,
    githubAuthProvider,
    googleAuthProvider,
  } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleView = () => setView(!view);

  const handleRegister = (e) => {
    e.preventDefault();
    const name = form.name;
    const password = form.password;

    // Name validation
    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    } else setNameError("");

    // Password validation
    const uppercaseReg = /[A-Z]/;
    const lowercaseReg = /[a-z]/;

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long");
      return;
    }
    if (!uppercaseReg.test(password)) {
      setPasswordError("Password must contain at least one uppercase letter");
      return;
    }
    if (!lowercaseReg.test(password)) {
      setPasswordError("Password must contain at least one lowercase letter");
      return;
    }

    // Create user
    createUser(form.email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: form.name, photoURL: form.photo })
          .then(() => {
            setUser({ ...user, displayName: form.name, photoURL: form.photo });
            toast.success("Account created successfully 🎉");
            navigate("/home");
          })
          .catch((err) => console.log(err));
      })
      .catch((err) => {
        toast.error(err.message);
        console.log(err);
      });
  };

  // google Auth

  const handleSignInWithGoogle = () => {
    googleAuthProvider()
      .then(() => {
        toast.success("Logged in with Google 🎉");
        navigate("/home");
      })
      .catch((err) => console.log(err));
  };

  // github auth

  const handleSignupWithGithub = () => {
    githubAuthProvider()
      .then(() => {
        toast.success("Logged in with Github 🎉");
        navigate("/home");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="relative w-screen h-screen flex justify-center items-center bg-gray-900 overflow-hidden">
      <div
        className="absolute w-full h-full bg-center bg-cover z-0"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/B2cGVhgL/pexels-josh-hild-1270765-2448749.jpg')",
        }}
      />
      <div className="absolute w-full h-full bg-black/50 backdrop-blur-sm z-0" />

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl p-10 shadow-2xl"
      >
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Sign Up
        </motion.h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-5">
          {/* Name */}
          <fieldset className="flex flex-col">
            <legend className="text-sm text-indigo-300 uppercase tracking-wide">
              Full Name
            </legend>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {nameError && (
              <p className="text-red-400 text-sm mt-1">{nameError}</p>
            )}
          </fieldset>

          {/* Photo URL */}
          <fieldset className="flex flex-col">
            <legend className="text-sm text-indigo-300 uppercase tracking-wide">
              Profile Photo URL
            </legend>
            <input
              type="text"
              name="photo"
              value={form.photo}
              onChange={handleChange}
              placeholder="Photo URL"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </fieldset>

          {/* Email */}
          <fieldset className="flex flex-col">
            <legend className="text-sm text-indigo-300 uppercase tracking-wide">
              Email
            </legend>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </fieldset>

          {/* Password */}
          <fieldset className="flex flex-col relative">
            <legend className="text-sm text-indigo-300 uppercase tracking-wide">
              Password
            </legend>
            <input
              type={view ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="p-3 rounded-md bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            {passwordError && (
              <p className="text-red-400 text-sm mt-1">{passwordError}</p>
            )}
            <span
              className="absolute right-3 top-3 cursor-pointer text-white"
              onClick={handleView}
            >
              {view ? <FaRegEyeSlash size={22} /> : <FaRegEye size={22} />}
            </span>
          </fieldset>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-shadow shadow-md"
          >
            Sign Up
          </motion.button>

          <p className="text-center text-white">
            Already have an account?{" "}
            <Link
              to={"/auth/login"}
              className="text-indigo-400 hover:text-indigo-200 underline transition-colors"
            >
              Login
            </Link>
          </p>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-white">
          <hr className="w-16 border-gray-400/40" />
          <span>OR</span>
          <hr className="w-16 border-gray-400/40" />
        </div>

        <motion.button
          onClick={handleSignInWithGoogle}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 w-full py-3 bg-white text-black font-semibold cursor-pointer rounded-md flex items-center justify-center gap-2 shadow-md hover:bg-gray-100 transition-all"
        >
          <FcGoogle size={24} />
         Log in with Google
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className="btn bg-black flex shadow-none w-full mt-3 rounded-lg py-5 text-white border-black hover:transition-all"
        >
          <button onClick={handleSignupWithGithub}>
            
            <p className="flex gap-3"> <FaGithub size={24} />Login with GitHub</p>
          </button>
        </motion.button>
      </motion.div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default Register;
