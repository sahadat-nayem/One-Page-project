import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { TfiSearch } from "react-icons/tfi";
const Navbar = () => {
  // active menu item
  const [active, setActive] = useState("");

  const menuItems = ["Projects", "Services", "Contact", "Testimonials"];

  return (
    <nav className="px-6 py-4 shadow-md bg-opacity-30 fixed w-full z-[100] transition-transform duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-lime-400 rounded-sm lg:relative lg:left-8"></div>
          <span className="text-white font-bold text-lg lg:relative lg:left-8">HomeQuest</span>
        </div>

        {/* Menu Links */}
        <ul className="hidden md:flex space-x-6 text-white font-normal">
          {menuItems.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`
                cursor-pointer px-3 py-1 rounded-full transition-all relative right-20
                ${active === item ? "border-white border-2" : "hover:bg-white hover:text-sky-600"}
              `}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          <span className="hidden md:inline text-white font-medium">
            +21 934 748 392
          </span>
          <div className="glass rounded-full p-2 hover:bg-slate-300">
            <TfiSearch  />
          </div>
          <button className="bg-lime-400 hover:bg-lime-300 text-gray-900 font-semibold px-4 py-2 rounded-full flex items-center justify-center gap-2">
            Get a Quote <FaArrowRight />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
