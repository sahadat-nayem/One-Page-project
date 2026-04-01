import React, { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState(""); // active menu item

  const menuItems = ["Projects", "Services", "Contact", "Testimonials"];

  return (
    <nav className="bg-gradient-to-r from-sky-400 to-sky-200 px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-lime-400 rounded-sm"></div>
          <span className="text-white font-bold text-lg">HomeQuest</span>
        </div>

        {/* Menu Links */}
        <ul className="hidden md:flex space-x-6 text-white font-normal">
          {menuItems.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`
                cursor-pointer px-3 py-1 rounded-full transition-all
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
          <button className="bg-lime-400 hover:bg-lime-300 text-gray-900 font-semibold px-4 py-2 rounded-full">
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;