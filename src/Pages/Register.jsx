import React, { use, useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAuth, updateProfile } from "firebase/auth";

const Register = () => {
  const [nameError, setNameError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    photo: "",
  });
  const navigate = useNavigate()

  const { createUser, setUser, updateUser } = use(AuthContext);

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
        updateUser({ displayName: name, photoUrl: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoUrl: photo });
            navigate("/home")
            
          })
          .catch((error) => {
            console.log(error);
            setUser(user)
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };

  return (
    <div className="relative w-screen h-screen flex justify-center items-center overflow-hidden">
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
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="p-3 rounded-lg bg-white/30 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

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
      </motion.div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default Register;
