import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Layout/Root.jsx";
import Home from "./Components/Home/Home.jsx";
import About from "./Components/About/About.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        index:true,
        path:"/home",
        loader:()=> fetch("/data.json"),
        element:<Home></Home>
      },{
        path:"/about",
        element:<About></About>

      }
    ]
  },
  {
    path:"/auth",
    element: <h2>Auth layout</h2>,

  },
  {
    path:"/*",
    element: <h2>Error</h2>,

  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
