import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Header/Navbar";
import Footer from "../Components/Footer/Footer";
import ScrollToTop from "../Components/ScroolToTop";

const Layout = () => {
  return (
    <div className="">
      <Navbar />
      <div className="border border-[#FF7F50] mt-2"></div>
      <div className=" min-h-[calc(100vh-421px)] ">
        <ScrollToTop />
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
