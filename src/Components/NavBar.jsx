import React, { use } from "react";

import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const NavBar = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        alert("You Logged out");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const links = (
    <>
      <li>
        <NavLink to={"/home"}>
          <p className="font-semibold text-lg">Home</p>
        </NavLink>
      </li>

      <li>
        <NavLink to={"/about"}>
          {" "}
          <p className="font-semibold text-lg">About</p>
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink to={"/profile"}>
            {" "}
            <p className="font-semibold text-lg">Profile</p>
          </NavLink>
        </li>
      )}
    </>
  );
  return (
    <div className="navbar px-6">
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
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to={"/home"}>
          {" "}
          <img
            class="object-contain h-9"
            src="https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg"
            alt=""
          />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <p></p>
      <div className="navbar-end  gap-3">
        <Link to={"/profile"}>
          {user ? (
            <img
              alt={user.displayName}
              title={user.displayName}
              className="rounded-full w-12 h-12 object-cover"
              src={user.photoURL}
            ></img>
          ) : (
            <FaUserCircle size={30} />
          )}
        </Link>
        {/* <p className="font-semibold hidden md:block">{user && <button className="btn bg-black text-white rounded-lg">Your Profile</button>}</p> */}
        {user ? (
          <Link
            onClick={handleLogOut}
            to={"/auth/register"}
            className="font-semibold btn flex items-center bg-yellow-300 rounded-lg text-lg"
          >
            Log Out
          </Link>
        ) : (
          <Link
            to={"/auth/login"}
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
