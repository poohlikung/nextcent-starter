
import React from "react";
import {
  FaRegPaperPlane,
  FaInstagram,
  FaDribbble,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

import LogoWhite from "../assets/img/logo-white.png";

const logocontact = [
  FaInstagram,
  FaDribbble,
  FaTwitter,
  FaYoutube,
];

function Footer() {
  return (
    <footer className="bg-[#263238] py-16">
      <div className="container mx-auto max-w-[1320px] px-6">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[2fr_0.8fr_0.8fr_1.2fr] md:gap-8">

          {/* Logo & Social */}
          <div>
            <img
              src={LogoWhite}
              alt="Nexcent Logo"
              className="w-[140px]"
            />

            <p className="my-6 text-sm leading-6 text-white">
              Copyright © 2020 Landify UI Kit.
              <br />
              All rights reserved
            </p>

            <ul className="flex gap-3">
              {logocontact.map((Icon, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#37474F] text-white"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-5 font-semibold text-white">
              Company
            </h4>

            <ul className="space-y-3 text-sm text-white">
              <li><a href="#">About us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Testimonials</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-5 font-semibold text-white">
              Support
            </h4>

            <ul className="space-y-3 text-sm text-white">
              <li><a href="#">Help center</a></li>
              <li><a href="#">Terms of service</a></li>
              <li><a href="#">Legal</a></li>
              <li><a href="#">Privacy policy</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-5 font-semibold text-white">
              Stay up to date
            </h4>

            <form className="flex items-center rounded-lg bg-[#515B60] px-3 py-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-300"
              />

              <button type="submit" className="text-white">
                <FaRegPaperPlane />
              </button>
            </form>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
