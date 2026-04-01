import { use, useEffect, useState } from "react";

const HouseCart = () => {
  const [houseData, setHouseData] = useState([]);

  useEffect(() => {
    fetch("/houseCart.json")
      .then((res) => res.json())
      .then((data) => setHouseData(data));
  }, []);

  return (
    <div className=" mx-auto px-4 py-12 font-sans max-w-6xl">
      <h2 className="text-3xl font-semibold text-center mb-10 text-gray-800">
        Exclusive properties by HomeQuest
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {houseData.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-2xl mb-4 h-64">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-sm font-medium shadow-sm">
                {item.status}
              </span>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <p className="text-gray-500 font-semibold text-sm">
                {item.image_url}
              </p>
              <h3 className="text-xl font-bold text-gray-800 leading-tight">
                {item.title}
              </h3>

              {/* Icons/Details Row */}
              <div className="flex items-center gap-4 text-gray-500 text-sm mt-3">
                <div className="flex items-center gap-1">
                  <span>📐</span> {item.area}
                </div>
                <div className="flex items-center gap-1">
                  <span>🛏️</span> {item.bedrooms}
                </div>
                <div className="flex items-center gap-1">
                  <span>🚿</span> {item.bathrooms}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <button className="mt-10 bg-green-900 text-white hover:bg-green-800 font-semibold px-6 py-3 rounded-xl  items-center justify-center gap-2 mx-auto block">
          View All Properties
        </button>
      </div>
    </div>
  );
};

export default HouseCart;
