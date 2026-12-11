import React, { useState } from "react";
import Logo from "../assets/img/logo-black.png";
import { FaBars } from "react-icons/fa";
const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const updateToggle = () => {
    setToggle(!toggle);
  };
  return (
    <nav className="bg-[#F5F7FA]">
      <div
        className="container mx-auto max-w-[1320px] relative
  h-auto p-10 flex flex-col md:flex-row
  md:items-center md:justify-between md:h-[80px]"
      >
        <div>
          <a href="#">
            <img src={Logo} alt="" />
          </a>
        </div>
        <ul className={`${toggle?"hidden":"flex"} flex md:flex flex-col md:flex-row my-5`}>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              Home
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              Service
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              Feature
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              Product
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              Testimonail
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a href="#" className="">
              FAQ
            </a>
          </li>
        </ul>
        <ul className={`${toggle?"hidden":"flex"} flex flex-col md:flex md:flex-row my-5`}>
          <li className="my-2 md:mx-4">
            <a
              href="#"
              className="inline-flex justify-center items-center py-2 px-4
                       text-[#4CAF4F]"
            >
              Login
            </a>
          </li>
          <li className="my-2 md:mx-4">
            <a
              href="#"
              className="inline-flex justify-center items-center py-2 px-4 text-white
                        border rounded-md bg-[#4CAF4F]"
            >
              Sign up
            </a>
          </li>
        </ul>

        {/* Hamburger icon */}
        <FaBars className="absolute right-5 cursor-pointer text-xl md:hidden
        " onClick={updateToggle} />
      </div>
    </nav>
  );
};

export default Navbar;
