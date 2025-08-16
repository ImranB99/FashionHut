import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Page/Home";
import About from "../Page/About";
import Contact from "../Page/Contact";
import Product from "../Page/Product";
import ProductDetails from "../Components/ProductDetails";
import SearchResult from "../Components/SearchPage";
import Login from "../Page/Login";
import Register from "../Page/Register";
import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        loader: () => fetch("/product.json"),
        Component: Home,
      },
      {
        path: "/product",
        loader: () => fetch("/product.json"),
        Component: Product,
      },
      {
        path: "/product/:id",
        loader: () => fetch("/product.json").then((res) => res.json()),
        element: (
          <PrivateRoute>
            <ProductDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/search",
        element: <SearchResult />,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
    ],
  },
]);
