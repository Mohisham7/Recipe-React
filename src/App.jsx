import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Component/Home";
import MealDetails from "./Component/MealDetails";
import ErrorPage from "./Component/Error";
import Layout from "./Component/Layout";
let router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/meal/:id", element: <MealDetails /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
