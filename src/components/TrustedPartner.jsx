

const TrustedPartner = () => {
  return (
    <div- className="max-w-7xl mx-auto px-4 py-16 font-sans">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Your Trusted Real Estate Partner
        </h2>
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors">
          Read all stories
          <span>→</span>
        </button>
      </div>

      {/* Testimonial Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* --- Card 1 --- */}
        <div className="bg-[#F8F8F7] p-8 rounded-[2.5rem] flex flex-col justify-between min-h-[400px]">
          <div>
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="User"
              className="w-20 h-20 rounded-full mb-8 grayscale hover:grayscale-0 transition-all cursor-pointer"
            />
            <p className="text-gray-600 text-lg leading-relaxed italic">
              “As a first-time buyer, I had many questions, but homequest guided
              me through every step.”
            </p>
          </div>
          <div className="mt-8">
            <h4 className="font-bold text-gray-900">Ayesha Rahman</h4>
            <p className="text-gray-400 text-sm">First-time Homebuyer</p>
          </div>
        </div>

        {/* --- Card 2 --- */}
        <div className="bg-[#F8F8F7] p-8 rounded-[2.5rem] flex flex-col justify-between min-h-[400px]">
          <div>
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="User"
              className="w-20 h-20 rounded-full mb-8 grayscale hover:grayscale-0 transition-all cursor-pointer"
            />
            <p className="text-gray-600 text-lg leading-relaxed italic">
              “I was nervous about selling my home, but Homequest made it so
              easy. Their marketing was top-notch.”
            </p>
          </div>
          <div className="mt-8">
            <h4 className="font-bold text-gray-900">Tanvir Khan</h4>
            <p className="text-gray-400 text-sm">First-time Homebuyer</p>
          </div>
        </div>

        {/* --- Card 3 --- */}
        <div className="bg-[#F8F8F7] p-8 rounded-[2.5rem] flex flex-col justify-between min-h-[400px]">
          <div>
            <img
              src="https://randomuser.me/api/portraits/men/46.jpg"
              alt="User"
              className="w-20 h-20 rounded-full mb-8 grayscale hover:grayscale-0 transition-all cursor-pointer"
            />
            <p className="text-gray-600 text-lg leading-relaxed italic">
              “HomeQuest Realty made finding our home a breeze. Their team is
              knowledgeable and guiding.”
            </p>
          </div>
          <div className="mt-8">
            <h4 className="font-bold text-gray-900">Meherun Nesa</h4>
            <p className="text-gray-400 text-sm">First-time Homebuyer</p>
          </div>
        </div>
      </div>

      {/* Slider Navigation Icons (Bottom) */}
      <div className="flex justify-center gap-4 mt-12">
        <button className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all">
          ←
        </button>
        <button className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all">
          →
        </button>
      </div>
    </div->
  );
};

export default TrustedPartner;
