import React, { useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { toast, Toaster } from "react-hot-toast";

const NavBar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = async () => {
    try {
      await logOut();
      toast.success("You Logged out successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to log out");
    }
  };

  const links = (
    <>
      <li>
        <NavLink to="/home" className="font-semibold text-lg">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className="font-semibold text-lg">
          About
        </NavLink>
      </li>
      <li>
        <NavLink to="/all-course" className="font-semibold text-lg">
          All Course
        </NavLink>
      </li>
      <li>
        <NavLink to="/support" className="font-semibold text-lg">
          Support Us
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/profile" className="font-semibold text-lg">
            Profile
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="navbar fixed bg-[#FCF8F1] z-50 px-8">
      {/*  Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/home">
          <img
            className="object-contain h-9"
            src="https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg"
            alt="Vertex Logo"
          />
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end gap-3">
        {user ? (
          <Link to="/profile">
            {user.photoURL ? (
              <img
                alt={user.displayName || "User Profile"}
                title={user.displayName || user.email}
                className="rounded-full w-12 h-12 object-cover"
                src={user.photoURL}
              />
            ) : (
              <div
                title={user.displayName || user.email}
                className="rounded-full w-12 h-12 bg-gray-300 flex items-center justify-center text-xl font-bold text-gray-700"
              >
                {user.displayName
                  ? user.displayName.charAt(0).toUpperCase()
                  : user.email
                  ? user.email.charAt(0).toUpperCase()
                  : "U"}
              </div>
            )}
          </Link>
        ) : (
          <FaUserCircle size={30} />
        )}

        {user ? (
          <button
            onClick={handleLogOut}
            className="font-semibold btn flex items-center bg-yellow-300 rounded-lg text-lg"
          >
            Log Out
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="font-semibold btn flex items-center bg-yellow-300 rounded-lg text-lg"
          >
            Log In
          </Link>
        )}
      </div>
    </div>
  );
};

export default NavBar;
