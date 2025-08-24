/* eslint-disable no-undef */
import logo from "../assets/LOGO.png";
// import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <div className=" flex items-center justify-between  px-1 mx-auto ">
        <img className="h-14 w-auto  py-2" src={logo} alt="" />
        <div>
          <nav className="lg:flex items-center space-x-10 hidden ">
            <a href="/">
              <li className="text-slate-200 font-medium hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">
                Home
              </li>
            </a>
            <a href="/AboutUs">
              <li className="text-slate-200 font-medium hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">
                AboutUs
              </li>
            </a>
            <a href="/Contact">
              <li className="text-slate-200 font-medium hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">
                Contact
              </li>
            </a>
            <a href="/Resource">
              <li className="text-slate-200 font-medium hover:text-blue-500 text-xl list-none overflow-hidden transform transition duration-150 hover:scale-105">
                Resource
              </li>
            </a>
          </nav>
        </div>

        <div className="space-x-1 hidden lg:block ">
          <button className="border-2 py-1 px-2 border-[#612BD3] text-white font-medium hover:border-white overflow-hidden transform transition duration-150 hover:scale-105">
            Sign Up
          </button>
          <button className="py-1 px-1 bg-gradient-to-r from-[#110146] to-[#770096] text-white font-medium  overflow-hidden transform transition duration-150 hover:scale-105">
            Get help you need
          </button>
        </div>
        <button
          className="inline-flex items-center p-1 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-dropdown"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
      </div>
      {/* {isNavOpen && (
        <div>
          <div className="flex items-baseline space-x-4 flex-col gap-3 h-auto py-4 px-4 bg-purple-950 rounded-2xl">
            <Link to={"/"}>
              <button className="text-slate-200 font-extralight hover:text-blue-500">
                Home
              </button>
            </Link>

            <Link to={"/resource"}>
              <button className="text-slate-200 font-extralight hover:text-blue-500">
                Resource
              </button>
            </Link>

            <Link to={"/aboutus"}>
              <button className="text-slate-200 font-extralight hover:text-blue-500">
                About Us
              </button>
            </Link>

            <Link to={"/contact"}>
              <button className="text-slate-200 font-extralight hover:text-blue-500">
                Contact
              </button>
            </Link>
            <button className="border-2 py-1 px-2 border-[#612BD3] text-white hover:border-white">
              Sign Up
            </button>

            <button className="py-1 px-1 bg-gradient-to-r from-[#110146] to-[#770096] text-white font-thin ">
              Get help you need
            </button>
          </div>
          <div className="space-x-1 flex-col flex items-center"></div>
        </div>
      )} */}
    </div>
  );
};

export default Header;
