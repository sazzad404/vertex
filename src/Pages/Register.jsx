import React, { use, useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAuth, updateProfile } from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { FaRegEye } from "react-icons/fa";

import { FaRegEyeSlash } from "react-icons/fa";

const Register = () => {
  const [nameError, setNameError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    photo: "",
  });
  const [view, setView] = useState(false);
  const navigate = useNavigate();

  const { createUser, setUser, updateUser, googleAuthProvider } =
    use(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    // console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    console.log(photo);
    if (name.length < 5) {
      setNameError("Name should be more than 5 character");
      return;
    } else {
      setNameError("");
    }
    const email = form.email.value;
    const password = form.password.value;

    // console.log(name, email, password);
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            navigate("/home");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };
  const handleSignInWithGoogle = () => {
    googleAuthProvider()
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate("/home");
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
    <div className="relative w-screen h-screen  flex justify-center items-center overflow-hidden">
      <div
        className="absolute w-full h-full object-cover bg-center z-0"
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
          Sign Up
        </h2>
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          {/* Form Fields */}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {nameError && <p className=" text-sm text-red-400">{nameError}</p>}
          <input
            type="text"
            name="photo"
            value={form.photo}
            onChange={handleChange}
            placeholder="Photo URL"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="email"
            name="email"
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

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Sign Up
          </button>
          <p className="font-semibold">
            Already have an account?{" "}
            <Link
              to={"/auth/login"}
              className="hover:text-indigo-800 text-indigo-600 cursor-pointer transition-colors duration-300 underlineellow-400"
            >
              Login
            </Link>
          </p>
        </form>
        <hr className="mt-8 border-gray-200" />
        <p className="text-center mb-2">or</p>
        <button
          onClick={handleSignInWithGoogle}
          className="btn bg-white w-full rounded-lg text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Sign up with Google
        </button>
      </motion.div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default Register;
