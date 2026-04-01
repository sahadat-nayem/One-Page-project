import React from "react";
import { BsFilePostFill } from "react-icons/bs";
import { FaHome } from "react-icons/fa";
import { RiBankFill } from "react-icons/ri";

const Pater = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 font-sans">
      {/* Title Section */}
      <h2 className="text-3xl md:text-4xl font-normal text-center text-gray-900 mb-12">
        Your trusted real estate partner
      </h2>

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* --- Card 1: Property Buying --- */}
        <div className="relative h-[450px] group overflow-hidden rounded-[2rem] cursor-pointer shadow-lg">
          <img
            src="https://i.ibb.co.com/twNRQbXW/Atlanta-Series.webp"
            alt="Property Buying"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Top Right Icon */}
          <div className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-black"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </div>
          {/* Bottom Info Box */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/40 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 text-white">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl italic">
              <RiBankFill />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Property Buying</h3>
              <p className="text-sm text-gray-300">Starting from $1,200</p>
            </div>
          </div>
        </div>

        {/* --- Card 2: Property Selling --- */}
        <div className="relative h-[450px] group overflow-hidden rounded-[2rem] cursor-pointer shadow-lg">
          <img
            src="https://i.ibb.co/xS7tCgtj/Getty-Images-162528100-a545d283c989476fb7c3e898e3095306.jpg"
            alt="Property Selling"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-black"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/40 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 text-white">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl italic">
              <FaHome />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Property Selling</h3>
              <p className="text-sm text-gray-300">Starting from $1,200</p>
            </div>
          </div>
        </div>

        {/* --- Card 3: Renting Services --- */}
        <div className="relative h-[450px] group overflow-hidden rounded-[2rem] cursor-pointer shadow-lg">
          <img
            src="https://i.ibb.co/ds6CXdJz/mordern-home.jpg"
            alt="Renting Services"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-black"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/40 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center gap-4 text-white">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl italic">
              <BsFilePostFill />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Renting Services</h3>
              <p className="text-sm text-gray-300">Starting from $1,200</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pater;
