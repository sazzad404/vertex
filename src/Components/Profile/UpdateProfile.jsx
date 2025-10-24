import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../../Provider/AuthProvider";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: user?.displayName || "",
    photoURL: user?.photoURL || "",
    email: user?.email || "",
    phone: "",
    location: "",
    bio: "",
  });

    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate()

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateUser({
        displayName: form.name,
        photoURL: form.photoURL,
      });
      toast.success("Profile updated successfully 🎉");
      navigate("/profile")
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile 😔");
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100 p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <motion.h1
          className="text-4xl font-bold text-center text-indigo-400"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          ✏️ Edit Your Profile
        </motion.h1>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/10 p-10 rounded-2xl backdrop-blur-lg shadow-xl border border-white/20"
        >
          <fieldset className="flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Full Name
            </legend>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="p-3 rounded-md bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Your name"
            />
          </fieldset>

          <fieldset className="flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Profile Photo URL
            </legend>
            <input
              type="text"
              name="photoURL"
              value={form.photoURL}
              onChange={handleChange}
              className="p-3 rounded-md bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Profile picture link"
            />
          </fieldset>

          <fieldset className="flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Email (read only)
            </legend>
            <input
              type="email"
              name="email"
              value={form.email}
              disabled
              className="p-3 rounded-md bg-white/20 opacity-70 cursor-not-allowed"
            />
          </fieldset>

          <fieldset className="flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Phone Number
            </legend>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="p-3 rounded-md bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="+880 1XXXXXXXXX"
            />
          </fieldset>

          <fieldset className="md:col-span-2 flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Bio
            </legend>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows="3"
              className="p-3 rounded-md bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Write a short bio about yourself..."
            ></textarea>
          </fieldset>

          <fieldset className="md:col-span-2 flex flex-col space-y-2">
            <legend className="text-sm text-indigo-300 uppercase tracking-wider">
              Location
            </legend>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="p-3 rounded-md bg-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="City, Country"
            />
          </fieldset>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
            type="submit"
            className="md:col-span-2 bg-indigo-600 py-3 rounded-md text-white font-semibold hover:bg-indigo-700 transition-all shadow-lg"
          >
            Save Changes
          </motion.button>
        </form>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={form.photoURL || user?.photoURL}
            alt="Profile"
            className="w-32 h-32 mx-auto object-cover rounded-full shadow-xl border-4 border-indigo-500"
          />
          <h3 className="mt-4 text-xl font-semibold">{form.name}</h3>
          <p className="text-gray-400">{form.email}</p>
          {form.location && (
            <p className="text-gray-400 text-sm mt-1">{form.location}</p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default UpdateProfile;
