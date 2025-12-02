import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Layout/Root.jsx";
import Home from "./Components/Home/Home.jsx";
import About from "./Components/About/About.jsx";
import CourseDetails from "./Components/CourseDetails/CourseDetails.jsx";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import AuthLayout from "./Layout/AuthLayout.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import PrivateRoute from "./Provider/PrivateRoute.jsx";
import Loader from "./Components/Loader/Loader.jsx";
import LoaderCircle from "./Components/Loader/LoaderCircle.jsx";
import Error from "./Components/Error/Error.jsx";
import Profile from "./Components/Profile/Profile.jsx";
import UpdateProfile from "./Components/Profile/UpdateProfile.jsx";
import Support from "./Components/Support Us/Support.jsx";
import AllCourse from "./Components/AllCourse/AllCourse.jsx";
import AllCourses from "./Components/AllCourse/AllCourse.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: "/home",
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <LoaderCircle></LoaderCircle>,
        element: <Home></Home>,
      },
      {
        path: "all-course",
        Component: AllCourses,
        loader: async () => {
          const res = await fetch("/data.json")
          return res.json();
        },
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/support",
        Component: Support,
      },
      {
        path: "/coursedetails/:skillId",
        element: <CourseDetails></CourseDetails>,
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <LoaderCircle></LoaderCircle>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/updateprofile",
        element: (
          <PrivateRoute>
            <UpdateProfile></UpdateProfile>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/*",
    element: <Error></Error>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
