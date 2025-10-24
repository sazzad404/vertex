import React, { use } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../../Provider/AuthProvider";
import { Link } from "react-router";

const Profile = () => {
  const { user } = use(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-gray-100">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center justify-center py-20 px-6 text-center"
      >
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 200 }}
          src={user?.photoURL || "https://i.ibb.co/KVZ1zGg/default-avatar.png"}
          alt="Profile"
          className="w-40 h-40 rounded-full border-4 border-indigo-500 shadow-lg object-cover"
        />
        <h1 className="mt-6 text-4xl font-bold text-white">
          {user?.displayName || "Anonymous User"}
        </h1>
        <p className="text-gray-400 text-lg mt-2">
          {user?.email ||
            user?.providerData?.[0]?.email ||
            "No email available"}
        </p>

        <p className="mt-4 text-gray-300 max-w-2xl">
          Full-stack developer & passionate learner. Focused on creating
          beautiful web experiences and exploring cutting-edge technologies
          every day.
        </p>

        <Link to={"/updateprofile"}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="mt-6 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium shadow-lg"
          >
            Edit Profile
          </motion.button>
        </Link>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto text-center py-10 border-t border-gray-700"
      >
        <div className="hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold text-indigo-400">12</h3>
          <p className="text-gray-400 mt-1">Courses</p>
        </div>
        <div className="hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold text-indigo-400">250</h3>
          <p className="text-gray-400 mt-1">Followers</p>
        </div>
        <div className="hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold text-indigo-400">2023</h3>
          <p className="text-gray-400 mt-1">Joined</p>
        </div>
      </motion.section>

      {/* Recent Activity */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="max-w-6xl mx-auto py-14 px-4"
      >
        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">
          🕓 Recent Activity
        </h2>
        <div className="space-y-4">
          {[
            "Completed React Course",
            "Started Tailwind Project",
            "Earned JavaScript Badge",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-800/60 p-4 rounded-lg border border-gray-700"
            >
              <p className="text-gray-200">{item}</p>
              <p className="text-gray-500 text-sm">2 days ago</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="max-w-6xl mx-auto py-14 px-4"
      >
        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">
          ⚙️ Skills & Tools
        </h2>
        <div className="flex flex-wrap gap-4">
          {[
            "React",
            "Node.js",
            "Firebase",
            "Tailwind",
            "MongoDB",
            "Git",
            "Next.js",
          ].map((skill, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 px-4 py-2 rounded-full cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* Sponsor Showcase (just for show) */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="py-16 border-t border-gray-800 text-center"
      >
        <h2 className="text-xl font-semibold text-gray-300 mb-8">
          🌐 Proudly Supported By
        </h2>
        <div className="flex justify-center flex-wrap gap-10 opacity-70">
          {[
            "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg",
            "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-squarestone.svg",
            "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-martino.svg",
            "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-waverio.svg",
          ].map((src, i) => (
            <motion.img
              key={i}
              whileHover={{ scale: 1.1 }}
              src={src}
              alt="Sponsor"
              className="w-28 h-auto"
            />
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Profile;
