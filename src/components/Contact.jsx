import React from "react";

const Contact = () => {
  return (
    <section className=" font-sans my-10">
      {/* Background Container */}
      <div
        className="relative rounded-t-2xl overflow-hidden bg-cover bg-center h-[500px] flex items-center bg-[url('https://i.ibb.co/xS7tCgtj/Getty-Images-162528100-a545d283c989476fb7c3e898e3095306.jpg')]"
      >
        {/* Dark Overlay for Text Visibility */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content Container (Centered with flex) */}
        <div className="relative z-10 w-full text-center px-6 md:px-12 flex flex-col items-center">
          {/* Title */}
          <h2 className="text-5xl md:text-6xl font-normal text-white leading-tight mb-8">
            Ready to Make a <br className="hidden md:block" /> Move? Contact Us
            Now!
          </h2>

          {/* Subtitle/Description */}
          <p className="max-w-3xl text-gray-200 text-lg leading-relaxed mb-12">
            Contact us today to discuss your property needs and choose the right
            plan. We're here to guide you through every step of the process.
          </p>

          {/* Neon Green Button */}
          <button className="bg-[#D9FF32] text-black font-bold py-5 px-12 rounded-full hover:bg-[#c4e62d] transition-all text-sm md:text-base">
            Get Your Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
