import React from "react";

const MessageVideo = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 font-sans">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
          A message from our CEO
        </h2>
        <p className="max-w-3xl mx-auto text-gray-500 leading-relaxed text-sm md:text-base">
          With years of experience in the real estate industry, we are dedicated
          to helping individuals and families discover the perfect property that
          aligns with their lifestyle and needs.
        </p>
      </div>

      {/* Video/Image Card Section */}
      <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl h-[400px] md:h-[600px] max-w-5xl mx-auto">
        {/* Thumbnail Image */}
        <img
          src="https://i.ibb.co.com/Q3NrjdqS/premium-photo-1661508620175-3ae20da61cda.avif"
          alt="CEO Message"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Dark Overlay for Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

        {/* Content Overlay */}
        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
          <div className="text-white">
            <h3 className="text-xl md:text-2xl font-semibold mb-2">
              Owning a home is a keystone of wealth...
            </h3>
            <p className="text-gray-300 text-sm md:text-lg">
              Sarah Thompson • CEO & Founder
            </p>
          </div>

          {/* Play Button */}
          <button className="bg-white p-6 rounded-2xl shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center group/btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-8 h-8 text-black group-hover/btn:scale-110 transition-transform"
            >
              <path
                fillRule="evenodd"
                d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MessageVideo;
