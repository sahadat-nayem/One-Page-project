

const Form = () => {
  return (
    <div className="bg-[#1A3021] py-20 px-6 md:px-12 rounded-[3rem] max-w-7xl mx-auto my-10 font-sans text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Side: Content */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-8">
              Let's Find Your <br /> Perfect Property
            </h2>
            <p className="text-gray-300 text-lg max-w-md leading-relaxed">
              Have questions or ready to take the next step? Whether you're
              buying, selling, or just exploring options.
            </p>
          </div>

          {/* Contact Info (Bottom Left) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-400 text-sm mb-2 font-medium">
                Email Address
              </p>
              <a
                href="mailto:support@homequest.com"
                className="text-white hover:underline"
              >
                support@homequest.com
              </a>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2 font-medium">
                Phone Call
              </p>
              <p className="text-white">+0291801920, +982771882</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {/* Name Input */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                Your name
              </label>
              <input
                type="text"
                placeholder="First and last name"
                className="bg-transparent w-full outline-none text-white placeholder-gray-500"
              />
            </div>

            {/* Dropdown: What do you want? */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                What do you want?
              </label>
              <select className="bg-transparent w-full outline-none text-white appearance-none cursor-pointer">
                <option className="bg-[#1A3021]">Buy a house</option>
                <option className="bg-[#1A3021]">Rent a house</option>
                <option className="bg-[#1A3021]">Sell a house</option>
              </select>
              <span className="absolute right-0 bottom-3 text-gray-400">▼</span>
            </div>

            {/* Preferred Location */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                Your preferred location
              </label>
              <select className="bg-transparent w-full outline-none text-white appearance-none cursor-pointer">
                <option className="bg-[#1A3021]">New York</option>
                <option className="bg-[#1A3021]">Dhaka</option>
                <option className="bg-[#1A3021]">London</option>
              </select>
              <span className="absolute right-0 bottom-3 text-gray-400">▼</span>
            </div>

            {/* Desired Budget */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                Your desired budget
              </label>
              <input
                type="text"
                placeholder="$900,000"
                className="bg-transparent w-full outline-none text-white placeholder-gray-500"
              />
            </div>

            {/* Email Address */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                Your email address
              </label>
              <input
                type="email"
                placeholder="yourmail@homequest.com"
                className="bg-transparent w-full outline-none text-white placeholder-gray-500"
              />
            </div>

            {/* Phone Number */}
            <div className="relative border-b border-gray-500 pb-2">
              <label className="block text-sm text-gray-300 mb-1">
                Your phone number
              </label>
              <input
                type="text"
                placeholder="+021 9029 9202"
                className="bg-transparent w-full outline-none text-white placeholder-gray-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button className="bg-[#D9FF32] text-black font-bold py-4 px-10 rounded-full hover:bg-[#c4e62d] transition-all">
              Get a Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
