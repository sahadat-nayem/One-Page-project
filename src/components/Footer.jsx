

const Footer = () => {
  return (
    <footer className="max-w-7xl mx-auto px-4 pt-20 pb-10 font-sans">
      {/* Top Section: Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Column 1: Brand and Contact */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-[#1A3021] p-2 rounded">
              <span className="text-white font-bold">H</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">HomeQuest</h2>
          </div>
          <div className="space-y-2 text-gray-600">
            <p>(907) 357-4333</p>
            <p>hello@homequest.com</p>
          </div>
          {/* Social Icons */}
          <div className="flex gap-4 pt-4">
            <div className="w-10 h-10 bg-[#D9FF32] rounded-lg flex items-center justify-center cursor-pointer">
              <span className="font-bold">f</span>
            </div>
            <div className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50">
              <span className="font-bold text-sm">in</span>
            </div>
            <div className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50">
              <span className="text-xs">▶</span>
            </div>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h4 className="text-lg font-bold mb-6">Navigation</h4>
          <ul className="space-y-4 text-gray-600">
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="text-[#1A3021] font-semibold underline cursor-pointer">
              Properties
            </li>
            <li className="hover:text-black cursor-pointer">Services</li>
            <li className="hover:text-black cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div>
          <h4 className="text-lg font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-gray-600">
            <li className="hover:text-black cursor-pointer">Pricing</li>
            <li className="hover:text-black cursor-pointer">FAQs</li>
            <li className="hover:text-black cursor-pointer">How it works</li>
            <li className="hover:text-black cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* Column 4: Office Location */}
        <div>
          <h4 className="text-lg font-bold mb-6">Office Location</h4>
          <div className="space-y-4 text-gray-600">
            <p>Emily Hattson</p>
            <p>940 Goldendale Dr, Wasilla, Alaska 99654, USA</p>
            <div className="flex items-center gap-2 text-[#1A3021] font-semibold cursor-pointer pt-2">
              <span>📍</span>
              <span>See on Map</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright and Legal */}
      <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-4">
          <p>© Homequest 2024</p>
          <span className="hidden md:inline">•</span>
          <p>All right reserved</p>
        </div>
        <div className="flex items-center gap-6">
          <p className="hover:text-black cursor-pointer">Terms & Conditions</p>
          <span className="hidden md:inline text-gray-300">•</span>
          <p className="hover:text-black cursor-pointer">Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
