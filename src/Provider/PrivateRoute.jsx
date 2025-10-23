import React, { use } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate } from "react-router";
import Loader from "../Components/Loader/Loader";

const PrivateRoute = ({ children }) => {
  const { user,setLoading,loading } = use(AuthContext);
  console.log(loading);
  if(loading){
    return <Loader></Loader>
  }
  if (user && user?.email) {
    return children;
  }
  return <Navigate to={"/auth/login"}></Navigate>
};

export default PrivateRoute;
