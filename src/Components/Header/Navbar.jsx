import React, { useContext } from "react";
import logo from "../../assets/WhatsApp_Image_2025-08-07_at_16.08.48_f99a5667-removebg-preview.png";
import { Link, NavLink } from "react-router";
import { FaCartArrowDown } from "react-icons/fa";
import ScratchBar from "../ScratchBar";
import { AuthContext } from "../../Context/AuthContext";

const Navbar = () => {
  const { user,logout } = useContext(AuthContext);

  const handelLogOut = ()=>{
    logout()
  }
  const link = (
    <>
      <NavLink to="/">HOME</NavLink>
      <NavLink to="/product">PRODUCT</NavLink>
      <NavLink to="/contact">CONTACT-US</NavLink>
      <NavLink to="/about">ABOUT</NavLink>
    </>
  );

  return (
    <div className="w-11/12 mx-auto relative mb-20  ">
      {/* 1st Nave */}
      <div className=" navbar fixed top-0 left-0 w-full z-50 bg-base-100 shadow-md py-5 lg:px-20 ">
        <div className="dropdown pt-5 sm:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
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
                d="M4 6h16M4 12h16M4 18h7"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-35 p-2 shadow font-bold"
          >
            {link}
          </ul>
        </div>
        {/* Logo */}
        <div className="navbar-start">
          <img className="sm:h-50 h-25 absolute mt-5" src={logo} alt="" />
        </div>
        {/* Middle */}
        <div className="navbar-center sm:flex hidden gap-4 mt-2 font-semibold">
          {link}
        </div>
        {/* End */}
        <div className="navbar-end">
          <div className="flex gap-2">
            {/* <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-24 md:w-auto hidden lg:inline-block"
            /> */}
            <div className="hidden lg:inline-block ">
              <ScratchBar />
            </div>
            <div>
              <Link
                to="/login"
                className="btn bg-orange-600 hover:bg-orange-700 text- font-bold text-white"
              >
                Sign In
              </Link>
            </div>

            <Link to="/cart">
              <FaCartArrowDown size={34} className="text-orange-600" />
            </Link>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  {user && user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="Profile"
                      className="w-10 h-10 rounded-full border border-gray-300"
                    />
                  ) : user ? (
                    <div className="w-10 h-10 rounded-full  flex items-center justify-center bg-gray-300">
                      <span className="text-gray-600 font-bold text-2xl mb-1">
                        {user.email?.[0]?.toUpperCase() || "?"}
                      </span>
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <img
                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                        alt="Guest"
                      />
                    </div>
                  )}
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 space-y-2 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </a>
                </li>
                <li>
                  <a>Settings</a>
                </li>
                <li>
                  <button onClick={handelLogOut} className="btn bg-orange-600 hover:bg-orange-700 text-white font-semibold">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Navbar;
