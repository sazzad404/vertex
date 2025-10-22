import React from "react";
import { Outlet } from "react-router";
import Footer from "../Components/Footer/Footer";
import NavBar from "../Components/NavBar";

const AuthLayout = () => {
  return (
    <div className="min-h-screen">
      <header>
        <NavBar></NavBar>
      </header>
      <main className=" mx-auto">
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default AuthLayout;
