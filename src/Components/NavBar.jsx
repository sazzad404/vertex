import React from "react";
import logo from "../assets/remove.png";
import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router";

const NavBar = () => {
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
          <p className="font-semibold text-lg">about</p>
        </NavLink>
      </li>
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
        <img
          class="object-contain h-9"
          src="https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg"
          alt=""
        />
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end gap-3">
        <FaUserCircle size={30} />
        <Link to={"/auth/login"} className="font-semibold btn flex items-center bg-yellow-300 rounded-lg text-lg">
          Log In
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
