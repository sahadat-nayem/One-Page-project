const Banner = () => {
  return (
    <div
      className="w-full h-[90vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
      }}
    >
      {/* overlay */}
      <div className="w-full h-full bg-black/20 flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          
          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:relative lg:right-72 font-light leading-tight mb-6">
            Turning Your Real Estate <br />
            Dreams into Reality
          </h1>

          {/* Sub text */}
          <p className="text-gray-200 max-w-lg mb-8 lg:relative lg:right-72">
            Forget clunky application forms. We offer a modern, user-friendly
            platform that makes applying for a job a breeze.
          </p>

          {/* Search Box */}
          <div className="flex items-center bg-white rounded-lg overflow-hidden w-full max-w-md shadow-lg lg:relative lg:right-72">
            <input
              type="text"
              placeholder="Search your dream real estate"
              className="flex-1 px-5 py-3 text-gray-700 outline-none"
            />
            <button className="bg-green-900 text-white px-6 py-3 m-1 rounded-lg hover:bg-green-800 transition">
              Search for booking
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;